<?php
// Start output buffering to prevent any output before JSON
ob_start();

session_start();
require_once 'config.php';

// Clean any output that might have been generated
ob_clean();

header('Content-Type: application/json');

// Check if user is logged in as teacher
if (!isset($_SESSION['teacher_id']) || !isset($_SESSION['user_type']) || $_SESSION['user_type'] !== 'teacher') {
    ob_clean();
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized. Teacher access required.']);
    ob_end_flush();
    exit;
}

// Load environment variables
require_once __DIR__ . '/load-env.php';

<<<<<<< HEAD
// Groq API Key - REQUIRED from .env file
if (!getenv('GROQ_API_KEY') || !getenv('GROQ_API_URL')) {
    ob_clean();
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Groq API configuration missing. Please check your .env file and ensure GROQ_API_KEY and GROQ_API_URL are set.',
        'error_type' => 'MISSING_API_CONFIG'
    ]);
    ob_end_flush();
    exit;
}
$groq_api_key = getenv('GROQ_API_KEY');
$groq_api_url = getenv('GROQ_API_URL');
=======
// Groq API Key - loaded from .env file
$groq_api_key = getenv('GROQ_API_KEY');
if (!$groq_api_key) {
    die("GROQ_API_KEY not set in environment.");
}
$groq_api_url = getenv('GROQ_API_URL') ?: 'https://api.groq.com/openai/v1/chat/completions';
>>>>>>> 3513087ee6f78fb5965c44e83ec6cf2a80b32454

// Handle file upload
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        // Check if file was uploaded
        if (!isset($_FILES['pdf_file']) || $_FILES['pdf_file']['error'] !== UPLOAD_ERR_OK) {
            throw new Exception('No file uploaded or upload error occurred.');
        }

        $file = $_FILES['pdf_file'];
        $lesson_title = $_POST['lesson_title'] ?? 'Untitled Lesson';
        $topic_category = $_POST['topic_category'] ?? 'custom';

        // Validate file type
        $file_ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        if ($file_ext !== 'pdf') {
            throw new Exception('Invalid file type. Only PDF files are allowed.');
        }

        // Validate file size (10MB max)
        if ($file['size'] > 10 * 1024 * 1024) {
            throw new Exception('File size exceeds 10MB limit.');
        }

        // Read PDF content
        $pdf_content = extractPDFText($file['tmp_name']);
        
        if (empty($pdf_content)) {
            throw new Exception('Could not extract text from PDF. Please ensure the PDF contains readable text.');
        }

        // Truncate content if too long (Groq has token limits)
        // Keep it reasonable - around 30000 characters to leave room for prompt and response
        $max_chars = 30000;
        if (strlen($pdf_content) > $max_chars) {
            $pdf_content = substr($pdf_content, 0, $max_chars) . '... [Content truncated for processing]';
        }

        // Validate that we have content
        if (empty(trim($pdf_content))) {
            throw new Exception('PDF content is empty after extraction. Please ensure the PDF contains readable text.');
        }

        // Generate lesson using Groq AI
        $lesson_html = generateLessonWithAI($pdf_content, $lesson_title, $topic_category, $groq_api_key, $groq_api_url);
        
        // Validate generated lesson
        if (empty(trim($lesson_html))) {
            throw new Exception('AI generated empty lesson content. Please try again.');
        }

        // Save lesson to database
        $teacher_id = $_SESSION['teacher_id'];
        $lesson_id = saveLessonToDatabase($pdo, $teacher_id, $lesson_title, $topic_category, $lesson_html);

        // Clean output buffer before sending JSON
        ob_clean();
        echo json_encode([
            'success' => true,
            'message' => 'Lesson generated successfully!',
            'lesson_id' => $lesson_id,
            'lesson_html' => $lesson_html,
            'lesson_title' => $lesson_title
        ]);
        ob_end_flush();
        exit;

    } catch (Exception $e) {
        // Log detailed error information
        $errorDetails = [
            'message' => $e->getMessage(),
            'file' => $e->getFile(),
            'line' => $e->getLine()
        ];
        error_log("Create Lesson Error: " . json_encode($errorDetails));
        error_log("Stack trace: " . $e->getTraceAsString());
        
        ob_clean();
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => $e->getMessage(),
            'error_type' => 'LESSON_GENERATION_ERROR'
        ]);
        ob_end_flush();
        exit;
    } catch (Error $e) {
        // PHP 7+ fatal errors
        error_log("Create Lesson Fatal Error: " . $e->getMessage());
        error_log("File: " . $e->getFile() . " Line: " . $e->getLine());
        
        ob_clean();
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Fatal error: ' . $e->getMessage(),
            'error_type' => 'FATAL_ERROR'
        ]);
        ob_end_flush();
        exit;
    }
} else {
    ob_clean();
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    ob_end_flush();
    exit;
}

/**
 * Extract text from PDF file
 */
function extractPDFText($file_path) {
    // Method 1: Try using pdftotext command-line tool (Linux/Mac/Windows with poppler)
    if (function_exists('shell_exec')) {
        // Check if pdftotext is available
        $pdftotext_check = @shell_exec('which pdftotext 2>&1');
        if ($pdftotext_check && strpos($pdftotext_check, 'pdftotext') !== false) {
            $text = @shell_exec('pdftotext ' . escapeshellarg($file_path) . ' - 2>&1');
            if ($text && strlen(trim($text)) > 50) {
                return trim($text);
            }
        }
        
        // Try Windows path
        $text = @shell_exec('pdftotext.exe ' . escapeshellarg($file_path) . ' - 2>&1');
        if ($text && strlen(trim($text)) > 50) {
            return trim($text);
        }
    }
    
    // Method 2: Try using smalot/pdfparser if installed via Composer
    if (class_exists('Smalot\PdfParser\Parser')) {
        try {
            $parser = new \Smalot\PdfParser\Parser();
            $pdf = $parser->parseFile($file_path);
            $text = $pdf->getText();
            if ($text && strlen(trim($text)) > 50) {
                return trim($text);
            }
        } catch (Exception $e) {
            error_log("PDF Parser Error: " . $e->getMessage());
        }
    }
    
    // Method 3: Basic text extraction from PDF content
    // This is a fallback method - works for some PDFs but not all
    $content = @file_get_contents($file_path);
    if (!$content) {
        throw new Exception('Could not read PDF file.');
    }
    
    // Extract text between stream objects (basic PDF text extraction)
    $text = '';
    
    // Look for text objects in PDF
    preg_match_all('/\((.*?)\)/s', $content, $matches);
    if (!empty($matches[1])) {
        $text = implode(' ', $matches[1]);
        // Clean up the text
        $text = preg_replace('/[^\x20-\x7E\n\r]/', '', $text);
        $text = preg_replace('/\s+/', ' ', $text);
    }
    
    // If still no text, try extracting from BT/ET blocks
    if (empty(trim($text))) {
        preg_match_all('/BT\s*(.*?)\s*ET/s', $content, $btMatches);
        if (!empty($btMatches[1])) {
            foreach ($btMatches[1] as $block) {
                preg_match_all('/\((.*?)\)/s', $block, $blockMatches);
                if (!empty($blockMatches[1])) {
                    $text .= implode(' ', $blockMatches[1]) . ' ';
                }
            }
            $text = trim($text);
        }
    }
    
    // If no text found, throw an error
    if (empty(trim($text)) || strlen(trim($text)) < 50) {
        throw new Exception('Could not extract readable text from PDF. Please ensure the PDF contains text (not just images). For better results, install pdftotext or use a PDF parsing library like smalot/pdfparser.');
    }
    
    return trim($text);
}

/**
 * Generate lesson HTML using Groq AI
 */
function generateLessonWithAI($pdf_content, $lesson_title, $topic_category, $api_key, $api_url) {
    $prompt = "You are an expert educational content creator. Based on the following PDF content, create a complete HTML lesson page with the same structure and format as the student lessons in MathEase.

PDF Content:
" . $pdf_content . "

Requirements:
1. Create a complete HTML lesson page with the same structure as the student lessons
2. Include:
   - Lesson title and description
   - Learning objectives section
   - Detailed explanation section with examples
   - Practice examples
   - References section
   - Interactive elements if applicable
3. Use the same styling classes (Tailwind CSS) as the student lessons
4. Make it engaging and educational for Grade 11 students
5. Include proper HTML structure with sections, headings, and formatted content
6. Use icons from Font Awesome (fas classes)
7. Follow the same color scheme and design patterns

Topic Category: " . $topic_category . "
Lesson Title: " . $lesson_title . "

Generate the complete HTML lesson content (only the lesson content section, not the full HTML document).";

    // Check if cURL is available
    if (!function_exists('curl_init')) {
        throw new Exception('cURL extension is not enabled on this server');
    }

    $data = [
        'model' => 'llama-3.1-8b-instant',
        'messages' => [
            [
                'role' => 'system',
                'content' => 'You are an expert educational content creator specializing in creating interactive HTML lessons for mathematics education.'
            ],
            [
                'role' => 'user',
                'content' => $prompt
            ]
        ],
        'temperature' => 0.7,
        'max_tokens' => 8000
    ];

    $ch = curl_init($api_url);
    
    if ($ch === false) {
        throw new Exception('Failed to initialize cURL');
    }

    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($data),
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'Authorization: Bearer ' . $api_key
        ],
        CURLOPT_TIMEOUT => 60, // 60 seconds timeout for AI generation
        CURLOPT_CONNECTTIMEOUT => 10
    ]);

    $response = curl_exec($ch);
    $http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curl_error = curl_error($ch);
    curl_close($ch);

    // Check for cURL errors
    if ($curl_error) {
        error_log("Groq API cURL Error: " . $curl_error);
        throw new Exception('API request failed: ' . $curl_error);
    }

    // Check for empty response
    if (empty($response)) {
        error_log("Groq API Error: Empty response from API");
        throw new Exception('Empty response from AI service. Please try again.');
    }

    // Check HTTP status code
    if ($http_code !== 200) {
        error_log("Groq API Error: HTTP $http_code");
        error_log("Response: " . substr($response, 0, 500));
        $errorData = json_decode($response, true);
        $errorMessage = isset($errorData['error']['message']) ? $errorData['error']['message'] : 'HTTP ' . $http_code;
        throw new Exception('Groq API error: ' . $errorMessage);
    }

    // Decode JSON response
    $result = json_decode($response, true);
    
    // Check for JSON decode errors
    if (json_last_error() !== JSON_ERROR_NONE) {
        error_log("Groq API JSON Decode Error: " . json_last_error_msg());
        error_log("Response: " . substr($response, 0, 500));
        throw new Exception('Failed to parse API response: ' . json_last_error_msg());
    }
    
    // Check if response has expected structure
    if (!isset($result['choices'][0]['message']['content'])) {
        error_log("Groq API Invalid Response Structure: " . json_encode($result));
        throw new Exception('Invalid response from AI service. Missing content.');
    }

    return $result['choices'][0]['message']['content'];
}

/**
 * Save lesson to database
 */
function saveLessonToDatabase($pdo, $teacher_id, $title, $topic, $html_content) {
    try {
        // Create table if it doesn't exist
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS teacher_lessons (
                id INT AUTO_INCREMENT PRIMARY KEY,
                teacher_id INT NOT NULL,
                title VARCHAR(255) NOT NULL,
                topic VARCHAR(100) NOT NULL,
                html_content LONGTEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                INDEX idx_teacher (teacher_id),
                INDEX idx_topic (topic)
            )
        ");

        $stmt = $pdo->prepare("
            INSERT INTO teacher_lessons (teacher_id, title, topic, html_content)
            VALUES (?, ?, ?, ?)
        ");

        $stmt->execute([$teacher_id, $title, $topic, $html_content]);
        
        return $pdo->lastInsertId();
    } catch (PDOException $e) {
        error_log("Database Error: " . $e->getMessage());
        throw new Exception('Failed to save lesson to database.');
    }
}
?>
