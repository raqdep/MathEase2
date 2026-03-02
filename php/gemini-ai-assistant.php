<?php
/**
 * Gemini AI Learning Assistant
 * Analyzes student performance and provides personalized recommendations
 */

// Start output buffering to prevent any HTML output
ob_start();

session_start();

// Clear any previous output
ob_clean();

header('Content-Type: application/json');

// Error handling
error_reporting(E_ALL);
ini_set('display_errors', 0); // Don't display errors in output
ini_set('log_errors', 1);

// Load environment variables
require_once __DIR__ . '/load-env.php';

<<<<<<< HEAD
// Load API key from environment variable - REQUIRED
if (!getenv('GEMINI_API_KEY')) {
    ob_clean();
    echo json_encode([
        'success' => false,
        'message' => 'GEMINI_API_KEY is not configured. Please check your .env file.',
        'error' => 'MISSING_API_KEY'
    ]);
    exit;
}
$GEMINI_API_KEY = getenv('GEMINI_API_KEY');
=======
// Load API key from environment variable
$GEMINI_API_KEY = getenv('GEMINI_API_KEY') ?: 'AIzaSyAMZbtnPKhzJSjoB3kxz7xRP57qwZgDWSc';
>>>>>>> 3513087ee6f78fb5965c44e83ec6cf2a80b32454

// Database connection with error handling
try {
    if (file_exists('db_connection.php')) {
        require_once 'db_connection.php';
    } else {
<<<<<<< HEAD
        // Fallback: Create database connection manually using environment variables - REQUIRED
        if (!getenv('LEGACY_DB_HOST') || !getenv('LEGACY_DB_NAME') || !getenv('LEGACY_DB_USER') || !getenv('LEGACY_DB_PASS')) {
            ob_clean();
            echo json_encode([
                'success' => false,
                'message' => 'Legacy database configuration missing. Please check your .env file.',
                'error' => 'DB_CONNECTION_ERROR'
            ]);
            exit;
        }
        $host = getenv('LEGACY_DB_HOST');
        $dbname = getenv('LEGACY_DB_NAME');
        $username = getenv('LEGACY_DB_USER');
        $password = getenv('LEGACY_DB_PASS');
=======
        // Fallback: Create database connection manually using environment variables
        $host = getenv('LEGACY_DB_HOST') ?: 'mathtry-db.c9aqi8mg6z1y.ap-southeast-2.rds.amazonaws.com';
        $dbname = getenv('LEGACY_DB_NAME') ?: 'mathease_database';
        $username = getenv('LEGACY_DB_USER') ?: 'admin';
        $password = getenv('LEGACY_DB_PASS') ?: 'mathtry123';
>>>>>>> 3513087ee6f78fb5965c44e83ec6cf2a80b32454
        
        $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    }
} catch (PDOException $e) {
    ob_clean();
    echo json_encode([
        'success' => false,
        'message' => 'Database connection failed. Please check your database settings.',
        'error' => 'DB_CONNECTION_ERROR'
    ]);
    exit;
}

class GeminiAssistant {
    private $apiKey;
    private $pdo;
    private $apiEndpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
    
    public function __construct($apiKey, $pdo) {
        $this->apiKey = $apiKey;
        $this->pdo = $pdo;
    }
    
    /**
     * Analyze student performance across all lessons
     */
    public function analyzeStudentPerformance($studentId, $topic = null) {
        try {
            // Get student info
            $studentInfo = $this->getStudentInfo($studentId);
            
            // Get lesson completion data
            $lessonData = $this->getLessonCompletionData($studentId);
            
            // Get quiz performance
            $quizData = $this->getQuizPerformance($studentId);
            
            // Get time spent on topics
            $timeData = $this->getTimeSpentData($studentId);
            
            // If analyzing Functions topic specifically, get detailed quiz data
            $functionsData = null;
            if ($topic === 'functions' || $topic === 'Functions') {
                $functionsData = $this->getFunctionsTopicQuizData($studentId);
            }
            
            // Perform rule-based analysis (replaces Gemini API)
            $analysisResult = $this->performRuleBasedAnalysis($studentInfo, $lessonData, $quizData, $timeData, $functionsData);
            
            // Extract analysis text and chart data
            $aiAnalysis = is_array($analysisResult) ? $analysisResult['analysis'] : $analysisResult;
            $chartData = is_array($analysisResult) ? ($analysisResult['chartData'] ?? []) : [];
            $metrics = is_array($analysisResult) ? ($analysisResult['metrics'] ?? []) : [];
            
            // Store analysis in database
            $this->storeAnalysis($studentId, $aiAnalysis);
            
            return [
                'success' => true,
                'student' => $studentInfo,
                'analysis' => $aiAnalysis,
                'chartData' => $chartData,
                'metrics' => $metrics,
                'weakAreas' => $this->extractWeakAreas($aiAnalysis),
                'recommendations' => $this->extractRecommendations($aiAnalysis),
                'timestamp' => date('Y-m-d H:i:s')
            ];
            
        } catch (Exception $e) {
            error_log("Gemini AI Analysis Error: " . $e->getMessage());
            return [
                'success' => false,
                'message' => 'Failed to analyze performance: ' . $e->getMessage()
            ];
        }
    }
    
    /**
     * Get student information
     */
    private function getStudentInfo($studentId) {
        // Query users table (students are stored in users table)
        $stmt = $this->pdo->prepare("
            SELECT 
                student_id as student_number,
                first_name, 
                last_name, 
                email, 
                grade_level
            FROM users
            WHERE id = ?
        ");
        $stmt->execute([$studentId]);
        $student = $stmt->fetch(PDO::FETCH_ASSOC);
        
        // Default values if not found
        if (!$student) {
            $student = [
                'first_name' => 'Student',
                'last_name' => '',
                'email' => '',
                'grade_level' => 11,
                'student_number' => ''
            ];
        }
        
        return $student;
    }
    
    /**
     * Get lesson completion data
     */
    private function getLessonCompletionData($studentId) {
        $stmt = $this->pdo->prepare("
            SELECT 
                t.name as topic_name,
                l.order_index as lesson_number,
                l.title as lesson_name,
                ulp.last_accessed as completed_at,
                COALESCE(ulp.time_spent_minutes, 0) * 60 as time_spent_seconds
            FROM user_lesson_progress ulp
            JOIN lessons l ON ulp.lesson_id = l.id
            JOIN topics t ON l.topic_id = t.id
            WHERE ulp.user_id = ? AND ulp.completed = TRUE
            ORDER BY ulp.last_accessed DESC
        ");
        $stmt->execute([$studentId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    /**
     * Get quiz performance data
     */
    private function getQuizPerformance($studentId) {
        // Check if quiz_attempts table uses student_id or user_id
        // Try with student_id first (for AI tables), fallback to user_id
        $stmt = $this->pdo->prepare("
            SELECT 
                quiz_type,
                score,
                total_questions,
                COALESCE(completion_time, 0) as time_taken_seconds,
                1 as attempt_number,
                completed_at,
                NULL as answers_data
            FROM quiz_attempts
            WHERE student_id = ? AND status = 'completed'
            ORDER BY completed_at DESC
            LIMIT 20
        ");
        
        try {
            $stmt->execute([$studentId]);
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            // If student_id column doesn't exist, try user_id
            $stmt = $this->pdo->prepare("
                SELECT 
                    quiz_type,
                    score,
                    total_questions,
                    COALESCE(completion_time, 0) as time_taken_seconds,
                    1 as attempt_number,
                    completed_at,
                    NULL as answers_data
                FROM quiz_attempts
                WHERE user_id = ? AND status = 'completed'
                ORDER BY completed_at DESC
                LIMIT 20
            ");
            $stmt->execute([$studentId]);
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        }
    }
    
    /**
     * Get Functions topic quiz performance specifically
     */
    private function getFunctionsTopicQuizData($studentId) {
        // Get lesson completion data for Functions topic
        $stmt = $this->pdo->prepare("
            SELECT 
                t.name as topic_name,
                l.order_index as lesson_number,
                l.title as lesson_name,
                ulp.last_accessed as completed_at,
                COALESCE(ulp.time_spent_minutes, 0) * 60 as time_spent_seconds
            FROM user_lesson_progress ulp
            JOIN lessons l ON ulp.lesson_id = l.id
            JOIN topics t ON l.topic_id = t.id
            WHERE ulp.user_id = ? AND t.name = 'Functions' AND ulp.completed = TRUE
            ORDER BY l.order_index ASC
        ");
        $stmt->execute([$studentId]);
        $lessons = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Get quiz attempts for Functions topic
        // Try with student_id first, fallback to user_id
        try {
            $quizStmt = $this->pdo->prepare("
                SELECT 
                    quiz_type,
                    score,
                    total_questions,
                    COALESCE(completion_time, 0) as time_taken_seconds,
                    completed_at,
                    NULL as answers_data
                FROM quiz_attempts
                WHERE student_id = ? AND quiz_type LIKE 'functions%' AND status = 'completed'
                ORDER BY completed_at DESC
            ");
            $quizStmt->execute([$studentId]);
            $quizzes = $quizStmt->fetchAll(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            // If student_id column doesn't exist, try user_id
            $quizStmt = $this->pdo->prepare("
                SELECT 
                    quiz_type,
                    score,
                    total_questions,
                    COALESCE(completion_time, 0) as time_taken_seconds,
                    completed_at,
                    NULL as answers_data
                FROM quiz_attempts
                WHERE user_id = ? AND quiz_type LIKE 'functions%' AND status = 'completed'
                ORDER BY completed_at DESC
            ");
            $quizStmt->execute([$studentId]);
            $quizzes = $quizStmt->fetchAll(PDO::FETCH_ASSOC);
        }
        
        return [
            'lessons' => $lessons,
            'quizzes' => $quizzes
        ];
    }
    
    /**
     * Get time spent on different topics
     */
    private function getTimeSpentData($studentId) {
        // Calculate time spent from user_lesson_progress table
        $stmt = $this->pdo->prepare("
            SELECT 
                t.name as topic_name,
                SUM(COALESCE(ulp.time_spent_minutes, 0) * 60) as total_time,
                COUNT(*) as session_count
            FROM user_lesson_progress ulp
            JOIN lessons l ON ulp.lesson_id = l.id
            JOIN topics t ON l.topic_id = t.id
            WHERE ulp.user_id = ? AND ulp.completed = TRUE
            GROUP BY t.name
        ");
        $stmt->execute([$studentId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    /**
     * Build context for Gemini AI analysis
     */
    private function buildAnalysisContext($studentInfo, $lessonData, $quizData, $timeData, $functionsData = null) {
        $context = "You are an expert mathematics tutor analyzing Grade 11 student performance in General Mathematics, specifically the Functions topic.\n\n";
        
        // Student info
        $context .= "STUDENT PROFILE:\n";
        $context .= "Name: {$studentInfo['first_name']} {$studentInfo['last_name']}\n";
        $context .= "Grade Level: {$studentInfo['grade_level']}\n\n";
        
        // Functions topic specific analysis
        if ($functionsData && !empty($functionsData['lessons'])) {
            $context .= "FUNCTIONS TOPIC - DETAILED ANALYSIS:\n";
            $context .= "The student has completed the following topics in Functions:\n";
            foreach ($functionsData['lessons'] as $lesson) {
                $timeMin = round($lesson['time_spent_seconds'] / 60, 1);
                $context .= "- Topic {$lesson['lesson_number']}: Completed in {$timeMin} minutes\n";
            }
            $context .= "\n";
            
            // Analyze quiz performance per topic
            if (!empty($functionsData['quizzes'])) {
                $context .= "QUIZ PERFORMANCE BY TOPIC:\n";
                $topicScores = [];
                foreach ($functionsData['quizzes'] as $quiz) {
                    $percentage = round(($quiz['score'] / $quiz['total_questions']) * 100, 1);
                    // Extract topic number from quiz_type (e.g., "functions_topic_1" -> Topic 1)
                    preg_match('/topic[_\s]*(\d+)/i', $quiz['quiz_type'], $matches);
                    $topicNum = $matches[1] ?? 'Unknown';
                    $context .= "- Topic {$topicNum} Quiz: {$quiz['score']}/{$quiz['total_questions']} ({$percentage}%)\n";
                    if (!isset($topicScores[$topicNum])) {
                        $topicScores[$topicNum] = [];
                    }
                    $topicScores[$topicNum][] = $percentage;
                }
                $context .= "\n";
                
                // Identify weak and strong topics
                $context .= "PERFORMANCE SUMMARY:\n";
                foreach ($topicScores as $topicNum => $scores) {
                    $avgScore = round(array_sum($scores) / count($scores), 1);
                    $status = $avgScore >= 60 ? "STRONG" : ($avgScore >= 40 ? "NEEDS IMPROVEMENT" : "WEAK");
                    $context .= "- Topic {$topicNum}: Average {$avgScore}% ({$status})\n";
                }
                $context .= "\n";
            }
        }
        
        // Lesson completion
        $context .= "ALL LESSON COMPLETION DATA:\n";
        if (empty($lessonData)) {
            $context .= "No lessons completed yet.\n";
        } else {
            foreach ($lessonData as $lesson) {
                $timeMin = round($lesson['time_spent_seconds'] / 60, 1);
                $context .= "- {$lesson['topic_name']} (Topic {$lesson['lesson_number']}): {$timeMin} minutes\n";
            }
        }
        $context .= "\n";
        
        // Quiz performance
        $context .= "OVERALL QUIZ PERFORMANCE:\n";
        if (empty($quizData)) {
            $context .= "No quizzes taken yet.\n";
        } else {
            foreach ($quizData as $quiz) {
                $percentage = round(($quiz['score'] / $quiz['total_questions']) * 100, 1);
                $timeMin = round($quiz['time_taken_seconds'] / 60, 1);
                $context .= "- {$quiz['quiz_type']}: {$quiz['score']}/{$quiz['total_questions']} ({$percentage}%) in {$timeMin} min\n";
            }
        }
        $context .= "\n";
        
        // Time distribution
        $context .= "TIME SPENT BY TOPIC:\n";
        if (empty($timeData)) {
            $context .= "No study session data available.\n";
        } else {
            foreach ($timeData as $time) {
                $totalMin = round($time['total_time'] / 60, 1);
                $context .= "- {$time['topic_name']}: {$totalMin} minutes ({$time['session_count']} sessions)\n";
            }
        }
        
        // Analysis request
        $context .= "\n\nPLEASE PROVIDE A DETAILED ANALYSIS IN TAGALOG AND ENGLISH (mixed):\n";
        $context .= "1. WEAK AREAS (Mga Mahinang Bahagi): Identify 3-5 specific topics where the student is struggling based on:\n";
        $context .= "   - Low quiz scores (below 60%)\n";
        $context .= "   - Multiple quiz attempts needed to pass\n";
        $context .= "   - Long time spent on topics\n";
        $context .= "   - Specific question types that were answered incorrectly\n\n";
        $context .= "2. STRENGTHS (Mga Kalakasan): Highlight 2-3 areas where the student is performing well:\n";
        $context .= "   - High quiz scores (above 80%)\n";
        $context .= "   - Quick topic completion\n";
        $context .= "   - Strong understanding of specific concepts\n\n";
        $context .= "3. PERSONALIZED RECOMMENDATIONS (Mga Rekomendasyon): Provide 5-7 specific, actionable steps in Tagalog:\n";
        $context .= "   - What specific topics to review\n";
        $context .= "   - Study techniques to improve\n";
        $context .= "   - Practice exercises to focus on\n";
        $context .= "   - Time management suggestions\n\n";
        $context .= "4. LEARNING PATTERN (Pattern ng Pag-aaral): Analyze the student's learning behavior:\n";
        $context .= "   - Study time distribution\n";
        $context .= "   - Quiz attempt patterns\n";
        $context .= "   - Completion rate\n";
        $context .=   "   - Areas of consistent difficulty\n\n";
        $context .= "5. NEXT STEPS (Susunod na Hakbang): Suggest what to focus on next:\n";
        $context .= "   - Which topic to review first\n";
        $context .= "   - Which concepts need more practice\n";
        $context .= "   - Recommended study schedule\n\n";
        $context .= "Format your response in clear sections with bullet points. Be encouraging but honest about areas needing improvement. Use a mix of Tagalog and English for better understanding.";
        
        return $context;
    }
    
    /**
     * Perform enhanced rule-based analysis with accurate metrics and chart data
     * Analyzes student performance using advanced PHP rules, statistical analysis, and generates chart data
     */
    private function performRuleBasedAnalysis($studentInfo, $lessonData, $quizData, $timeData, $functionsData = null) {
        $analysis = "";
        $studentName = trim($studentInfo['first_name'] . ' ' . $studentInfo['last_name']);
        $gradeLevel = $studentInfo['grade_level'] ?? 11;
        
        // Enhanced data structures for analysis
        $topicPerformance = [];
        $topicScoresDetailed = [];
        $weakAreas = [];
        $strengths = [];
        $performanceTrend = [];
        $timeDistribution = [];
        
        // Process Functions topic data if available
        if ($functionsData && !empty($functionsData['quizzes'])) {
            $topicScores = [];
            foreach ($functionsData['quizzes'] as $quiz) {
                $percentage = round(($quiz['score'] / $quiz['total_questions']) * 100, 1);
                preg_match('/topic[_\s]*(\d+)/i', $quiz['quiz_type'], $matches);
                $topicNum = $matches[1] ?? 'Unknown';
                
                if (!isset($topicScores[$topicNum])) {
                    $topicScores[$topicNum] = [];
                }
                $topicScores[$topicNum][] = [
                    'score' => $percentage,
                    'date' => $quiz['completed_at'] ?? date('Y-m-d'),
                    'time' => $quiz['time_taken_seconds'] ?? 0
                ];
                
                // Store for trend analysis
                $performanceTrend[] = [
                    'date' => $quiz['completed_at'] ?? date('Y-m-d'),
                    'score' => $percentage,
                    'topic' => "Topic $topicNum"
                ];
            }
            
            foreach ($topicScores as $topicNum => $scores) {
                $avgScore = round(array_sum(array_column($scores, 'score')) / count($scores), 1);
                $topicPerformance["Topic $topicNum"] = $avgScore;
                $topicScoresDetailed["Topic $topicNum"] = $scores;
                
                // Calculate weighted average (recent attempts weighted more)
                $weightedSum = 0;
                $totalWeight = 0;
                foreach ($scores as $idx => $scoreData) {
                    $weight = count($scores) - $idx; // More recent = higher weight
                    $weightedSum += $scoreData['score'] * $weight;
                    $totalWeight += $weight;
                }
                $weightedAvg = $totalWeight > 0 ? round($weightedSum / $totalWeight, 1) : $avgScore;
                
                // Calculate consistency (lower variance = more consistent)
                $variance = 0;
                foreach ($scores as $scoreData) {
                    $variance += pow($scoreData['score'] - $avgScore, 2);
                }
                $variance = count($scores) > 1 ? round($variance / (count($scores) - 1), 1) : 0;
                $consistency = max(0, 100 - min(100, $variance)); // Higher = more consistent
                
                if ($avgScore < 60 || ($weightedAvg < 60 && count($scores) > 1)) {
                    $weakAreas[] = [
                        'topic' => "Topic $topicNum",
                        'score' => $avgScore,
                        'weighted_score' => $weightedAvg,
                        'attempts' => count($scores),
                        'consistency' => $consistency,
                        'trend' => count($scores) > 1 ? ($scores[count($scores)-1]['score'] - $scores[0]['score']) : 0
                    ];
                } elseif ($avgScore >= 80 || ($weightedAvg >= 80 && count($scores) > 1)) {
                    $strengths[] = [
                        'topic' => "Topic $topicNum",
                        'score' => $avgScore,
                        'weighted_score' => $weightedAvg,
                        'consistency' => $consistency
                    ];
                }
            }
        }
        
        // Analyze overall quiz performance
        $overallScores = [];
        foreach ($quizData as $quiz) {
            $percentage = round(($quiz['score'] / $quiz['total_questions']) * 100, 1);
            $overallScores[] = $percentage;
            
            $quizType = $quiz['quiz_type'];
            if (!isset($topicPerformance[$quizType])) {
                $topicPerformance[$quizType] = [];
            }
            $topicPerformance[$quizType][] = $percentage;
            
            // Add to trend if date available
            if (isset($quiz['completed_at'])) {
                $performanceTrend[] = [
                    'date' => $quiz['completed_at'],
                    'score' => $percentage,
                    'topic' => $quizType
                ];
            }
        }
        
        // Calculate enhanced overall metrics
        $overallAverage = !empty($overallScores) ? round(array_sum($overallScores) / count($overallScores), 1) : 0;
        
        // Calculate improvement trend
        $improvementRate = 0;
        if (count($overallScores) > 1) {
            $firstHalf = array_slice($overallScores, 0, ceil(count($overallScores) / 2));
            $secondHalf = array_slice($overallScores, ceil(count($overallScores) / 2));
            $firstAvg = array_sum($firstHalf) / count($firstHalf);
            $secondAvg = array_sum($secondHalf) / count($secondHalf);
            $improvementRate = round($secondAvg - $firstAvg, 1);
        }
        
        // Calculate consistency score
        $overallVariance = 0;
        foreach ($overallScores as $score) {
            $overallVariance += pow($score - $overallAverage, 2);
        }
        $overallVariance = count($overallScores) > 1 ? round($overallVariance / (count($overallScores) - 1), 1) : 0;
        $consistencyScore = max(0, 100 - min(100, $overallVariance));
        
        // Analyze time spent patterns
        $timePatterns = [];
        foreach ($timeData as $time) {
            $avgTimePerSession = $time['total_time'] / max($time['session_count'], 1);
            $minutes = round($time['total_time'] / 60, 1);
            $timePatterns[$time['topic_name']] = [
                'total_minutes' => $minutes,
                'sessions' => $time['session_count'],
                'avg_per_session' => round($avgTimePerSession / 60, 1)
            ];
            $timeDistribution[$time['topic_name']] = $minutes;
        }
        
        // Build comprehensive analysis text (English only)
        $analysis .= "PERFORMANCE ANALYSIS FOR {$studentName} (Grade {$gradeLevel})\n\n";
        
        // EXECUTIVE SUMMARY
        $analysis .= "EXECUTIVE SUMMARY:\n";
        $analysis .= "- Overall Average Score: {$overallAverage}%";
        if ($overallAverage >= 90) {
            $analysis .= " (Outstanding Performance)\n";
        } elseif ($overallAverage >= 80) {
            $analysis .= " (Excellent Performance)\n";
        } elseif ($overallAverage >= 70) {
            $analysis .= " (Good Performance)\n";
        } elseif ($overallAverage >= 60) {
            $analysis .= " (Satisfactory - Needs Improvement)\n";
        } else {
            $analysis .= " (Needs Significant Improvement)\n";
        }
        
        if ($improvementRate > 0) {
            $analysis .= "- Improvement Trend: +{$improvementRate}% (Showing positive progress)\n";
        } elseif ($improvementRate < 0) {
            $analysis .= "- Improvement Trend: {$improvementRate}% (Performance declining - review needed)\n";
        } else {
            $analysis .= "- Improvement Trend: Stable performance maintained\n";
        }
        
        $analysis .= "- Consistency Score: {$consistencyScore}% (Higher = more consistent)\n";
        $analysis .= "- Total Quizzes Completed: " . count($quizData) . "\n";
        $analysis .= "- Lessons Completed: " . count($lessonData) . "\n";
        $analysis .= "\n";
        
        // WEAK AREAS
        $analysis .= "AREAS NEEDING IMPROVEMENT:\n";
        if (empty($weakAreas) && $overallAverage < 60) {
            $analysis .= "- Overall performance needs improvement (Average: {$overallAverage}%)\n";
            $analysis .= "- Focus on fundamental concepts and practice more problems\n";
            $analysis .= "- Review basic function operations, notation, and evaluation\n";
            $analysis .= "- Consider spending more time on each topic before moving forward\n";
        } elseif (!empty($weakAreas)) {
            // Sort by score (lowest first)
            usort($weakAreas, function($a, $b) {
                return $a['score'] <=> $b['score'];
            });
            
            foreach (array_slice($weakAreas, 0, 5) as $area) {
                $analysis .= "- {$area['topic']}: Average score {$area['score']}%";
                if ($area['weighted_score'] < $area['score']) {
                    $analysis .= " (Recent performance: {$area['weighted_score']}% - declining trend)";
                } elseif ($area['weighted_score'] > $area['score']) {
                    $analysis .= " (Recent performance: {$area['weighted_score']}% - improving trend)";
                }
                $analysis .= "\n";
                $analysis .= "  • Attempts: {$area['attempts']}";
                if ($area['attempts'] > 2) {
                    $analysis .= " (Multiple attempts show persistence - good!)";
                }
                $analysis .= "\n";
                $analysis .= "  • Consistency: {$area['consistency']}%";
                if ($area['consistency'] < 50) {
                    $analysis .= " (High variability - needs focused practice)";
                }
                $analysis .= "\n";
                if ($area['trend'] > 0) {
                    $analysis .= "  • Trend: Improving (+{$area['trend']}% from first to last attempt)\n";
                } elseif ($area['trend'] < 0) {
                    $analysis .= "  • Trend: Declining ({$area['trend']}% from first to last attempt) - Review needed\n";
                }
            }
            
            // Find additional weak areas from overall quiz data
            foreach ($topicPerformance as $topic => $scores) {
                if (is_array($scores)) {
                    $avg = round(array_sum($scores) / count($scores), 1);
                    if ($avg < 60 && !in_array($topic, array_column($weakAreas, 'topic'))) {
                        $analysis .= "- {$topic}: Average {$avg}% - Review this topic thoroughly\n";
                    }
                }
            }
        } else {
            $analysis .= "- No major weak areas identified. Continue practicing to maintain and improve performance.\n";
        }
        $analysis .= "\n";
        
        // STRENGTHS
        $analysis .= "STRENGTHS:\n";
        if (!empty($strengths)) {
            // Sort by score (highest first)
            usort($strengths, function($a, $b) {
                return $b['score'] <=> $a['score'];
            });
            
            foreach (array_slice($strengths, 0, 5) as $strength) {
                $analysis .= "- {$strength['topic']}: Excellent performance with {$strength['score']}% average score";
                if ($strength['weighted_score'] > $strength['score']) {
                    $analysis .= " (Recent performance: {$strength['weighted_score']}% - getting even better!)";
                }
                $analysis .= "\n";
                $analysis .= "  • Consistency: {$strength['consistency']}%";
                if ($strength['consistency'] > 70) {
                    $analysis .= " (Very consistent performance - excellent!)";
                }
                $analysis .= "\n";
            }
        }
        
        if ($overallAverage >= 80) {
            $analysis .= "- Overall strong performance: {$overallAverage}% average across all quizzes\n";
            $analysis .= "- Demonstrates solid understanding of function concepts\n";
        } elseif ($overallAverage >= 70) {
            $analysis .= "- Good overall performance: {$overallAverage}% average - Keep up the good work!\n";
        }
        
        // Check for efficient learning
        if (!empty($timePatterns) && !empty($topicPerformance)) {
            $efficientTopics = [];
            foreach ($timePatterns as $topic => $pattern) {
                if (isset($topicPerformance[$topic])) {
                    $score = is_array($topicPerformance[$topic]) 
                        ? round(array_sum($topicPerformance[$topic]) / count($topicPerformance[$topic]), 1)
                        : $topicPerformance[$topic];
                    $efficiency = $score / max($pattern['avg_per_session'], 1); // Score per minute
                    if ($efficiency > 2 && $score >= 70) {
                        $efficientTopics[] = $topic;
                    }
                }
            }
            if (!empty($efficientTopics)) {
                $analysis .= "- Efficient Learning: You mastered " . implode(', ', array_slice($efficientTopics, 0, 2)) . " quickly with good scores\n";
            }
        }
        
        if (empty($strengths) && $overallAverage < 70) {
            $analysis .= "- Focus on building confidence through consistent practice and reviewing fundamentals\n";
        }
        $analysis .= "\n";
        
        // PERSONALIZED RECOMMENDATIONS
        $analysis .= "PERSONALIZED RECOMMENDATIONS:\n";
        
        $recommendations = [];
        
        if ($overallAverage < 60) {
            $recommendations[] = "Focus on basic function concepts. Review function notation, evaluation, and basic operations thoroughly.";
            $recommendations[] = "Practice more problem-solving exercises. Solve at least 10-15 practice problems daily to build confidence.";
            $recommendations[] = "Watch video tutorials again for topics where you scored below 60%. Take notes while watching.";
            $recommendations[] = "Spend 45-60 minutes daily on Functions topic review before attempting quizzes again.";
        } elseif ($overallAverage < 70) {
            $recommendations[] = "Continue practicing but focus more on areas with lower scores.";
            $recommendations[] = "Review completed lessons and create summary notes on important concepts.";
            $recommendations[] = "Take practice quizzes more frequently to identify and address weak points.";
        } elseif ($overallAverage < 80) {
            $recommendations[] = "You're doing well! Focus on maintaining consistency and tackling more challenging problems.";
            $recommendations[] = "Review advanced concepts and try solving problems from different sources.";
        } else {
            $recommendations[] = "Excellent work! Continue challenging yourself with advanced problems.";
            $recommendations[] = "Consider helping classmates or exploring more complex function applications.";
        }
        
        if (!empty($weakAreas)) {
            $weakTopicNames = array_column(array_slice($weakAreas, 0, 3), 'topic');
            $recommendations[] = "Priority Review: Focus on " . implode(', ', $weakTopicNames) . " - These need the most attention.";
            $recommendations[] = "Create a study schedule: Spend 30-45 minutes daily specifically on weak topics.";
            $recommendations[] = "For weak topics, break down concepts into smaller parts and master each part before moving on.";
        }
        
        if (!empty($timePatterns)) {
            $longTimeTopics = [];
            foreach ($timePatterns as $topic => $pattern) {
                if ($pattern['avg_per_session'] > 60 && isset($topicPerformance[$topic])) {
                    $score = is_array($topicPerformance[$topic]) 
                        ? round(array_sum($topicPerformance[$topic]) / count($topicPerformance[$topic]), 1)
                        : $topicPerformance[$topic];
                    if ($score < 70) {
                        $longTimeTopics[] = $topic;
                    }
                }
            }
            if (!empty($longTimeTopics)) {
                $recommendations[] = "Break down study sessions for " . implode(', ', array_slice($longTimeTopics, 0, 2)) . " into shorter 20-30 minute focused sessions.";
            }
        }
        
        if ($improvementRate < 0) {
            $recommendations[] = "Your recent performance shows a decline. Review previous topics and take a break if needed.";
        } elseif ($improvementRate > 5) {
            $recommendations[] = "Great improvement! Keep up the momentum and continue practicing regularly.";
        }
        
        if ($consistencyScore < 50) {
            $recommendations[] = "Your performance varies significantly. Focus on consistent daily practice rather than cramming.";
        }
        
        $recommendations[] = "Take practice quizzes regularly to track improvement and identify areas needing attention.";
        $recommendations[] = "Join study groups or ask your teacher for help on difficult concepts - don't hesitate to seek support.";
        $recommendations[] = "Use the interactive tools in each topic to visualize and better understand function concepts.";
        
        foreach ($recommendations as $rec) {
            $analysis .= "- " . $rec . "\n";
        }
        $analysis .= "\n";
        
        // LEARNING PATTERN ANALYSIS
        $analysis .= "LEARNING PATTERN ANALYSIS:\n";
        
        $totalLessons = count($lessonData);
        $totalQuizzes = count($quizData);
        $completionRate = $totalLessons > 0 ? round(($totalLessons / max($totalLessons + 2, 1)) * 100, 1) : 0;
        
        $analysis .= "- Completion Rate: {$completionRate}% ({$totalLessons} lessons completed)\n";
        $analysis .= "- Total Quiz Attempts: {$totalQuizzes}\n";
        $analysis .= "- Average Quiz Score: {$overallAverage}%";
        if ($overallAverage >= 80) {
            $analysis .= " (Excellent performance!)";
        } elseif ($overallAverage >= 70) {
            $analysis .= " (Good performance)";
        } elseif ($overallAverage >= 60) {
            $analysis .= " (Satisfactory - room for improvement)";
        } else {
            $analysis .= " (Needs significant improvement)";
        }
        $analysis .= "\n";
        
        $analysis .= "- Performance Consistency: {$consistencyScore}%";
        if ($consistencyScore >= 70) {
            $analysis .= " (Very consistent - excellent!)";
        } elseif ($consistencyScore >= 50) {
            $analysis .= " (Moderately consistent)";
        } else {
            $analysis .= " (Inconsistent - needs more regular practice)";
        }
        $analysis .= "\n";
        
        if (!empty($timePatterns)) {
            $totalTime = array_sum(array_column($timePatterns, 'total_minutes'));
            $analysis .= "- Total Study Time: " . round($totalTime, 1) . " minutes across " . count($timePatterns) . " topics\n";
            $analysis .= "- Average Time per Topic: " . round($totalTime / max(count($timePatterns), 1), 1) . " minutes\n";
            
            $mostTimeTopic = '';
            $maxTime = 0;
            foreach ($timePatterns as $topic => $pattern) {
                if ($pattern['total_minutes'] > $maxTime) {
                    $maxTime = $pattern['total_minutes'];
                    $mostTimeTopic = $topic;
                }
            }
            if ($mostTimeTopic) {
                $analysis .= "- Most Time Spent On: {$mostTimeTopic} ({$maxTime} minutes)";
                if (isset($topicPerformance[$mostTimeTopic])) {
                    $score = is_array($topicPerformance[$mostTimeTopic]) 
                        ? round(array_sum($topicPerformance[$mostTimeTopic]) / count($topicPerformance[$mostTimeTopic]), 1)
                        : $topicPerformance[$mostTimeTopic];
                    if ($score < 70) {
                        $analysis .= " - This topic may need more review despite time spent";
                    } else {
                        $analysis .= " - Good investment of time, showing strong understanding";
                    }
                }
                $analysis .= "\n";
            }
        }
        
        // Analyze attempt patterns
        $quizAttemptsByType = [];
        foreach ($quizData as $quiz) {
            $type = $quiz['quiz_type'];
            if (!isset($quizAttemptsByType[$type])) {
                $quizAttemptsByType[$type] = 0;
            }
            $quizAttemptsByType[$type]++;
        }
        
        $multipleAttempts = [];
        foreach ($quizAttemptsByType as $type => $count) {
            if ($count > 1) {
                $multipleAttempts[] = $type . " ({$count} attempts)";
            }
        }
        
        if (!empty($multipleAttempts)) {
            $analysis .= "- Multiple Attempts: " . implode(', ', array_slice($multipleAttempts, 0, 3)) . " - Shows persistence and determination, which is excellent!\n";
        } else {
            $analysis .= "- Consistent Performance: Most quizzes passed on first attempt - Great job!\n";
        }
        
        $analysis .= "\n";
        
        // NEXT STEPS
        $analysis .= "NEXT STEPS:\n";
        
        if (!empty($weakAreas)) {
            $firstWeak = $weakAreas[0]['topic'];
            $analysis .= "- Priority Review: Start with {$firstWeak} - Focus on understanding core concepts before moving forward\n";
            $analysis .= "- Practice Strategy: Complete 5-10 practice problems daily for weak topics until you score above 70%\n";
            $analysis .= "- Assessment: Retake quizzes for weak topics after additional study to measure improvement\n";
        } else {
            $analysis .= "- Continue Learning: Move to next topics or review advanced concepts\n";
            $analysis .= "- Challenge Yourself: Try more difficult problems to strengthen and deepen understanding\n";
            $analysis .= "- Mastery: Aim for 90%+ scores on all topics to achieve mastery level\n";
        }
        
        if ($overallAverage < 70) {
            $analysis .= "- Study Schedule: Set aside 1 hour daily for Functions topic review and practice\n";
            $analysis .= "- Focus Areas: Function operations, domain and range, composition, and inverse functions\n";
            $analysis .= "- Foundation: Ensure you understand basic concepts before attempting advanced problems\n";
        } else {
            $analysis .= "- Maintain Performance: Continue regular practice to keep skills sharp and prevent forgetting\n";
            $analysis .= "- Advanced Topics: Consider exploring more complex function problems and real-world applications\n";
            $analysis .= "- Teaching: Try explaining concepts to others - this reinforces your own understanding\n";
        }
        
        $analysis .= "- Track Progress: Monitor your quiz scores over time to identify improvement patterns\n";
        $analysis .= "- Seek Help: Don't hesitate to ask your teacher or classmates about difficult concepts\n";
        $analysis .= "- Regular Practice: Consistency is key - practice a little every day rather than cramming\n";
        
        // Prepare chart data
        $chartData = [
            'topicPerformance' => [
                'labels' => [],
                'scores' => [],
                'colors' => []
            ],
            'timeDistribution' => [
                'labels' => [],
                'minutes' => [],
                'colors' => []
            ],
            'performanceTrend' => [
                'dates' => [],
                'scores' => [],
                'topics' => []
            ]
        ];
        
        // Topic Performance Chart Data
        foreach ($topicPerformance as $topic => $scores) {
            $avg = is_array($scores) ? round(array_sum($scores) / count($scores), 1) : $scores;
            $chartData['topicPerformance']['labels'][] = $topic;
            $chartData['topicPerformance']['scores'][] = $avg;
            // Color based on performance
            if ($avg >= 80) {
                $chartData['topicPerformance']['colors'][] = '#10b981'; // green
            } elseif ($avg >= 70) {
                $chartData['topicPerformance']['colors'][] = '#3b82f6'; // blue
            } elseif ($avg >= 60) {
                $chartData['topicPerformance']['colors'][] = '#f59e0b'; // amber
            } else {
                $chartData['topicPerformance']['colors'][] = '#ef4444'; // red
            }
        }
        
        // Time Distribution Chart Data
        foreach ($timeDistribution as $topic => $minutes) {
            $chartData['timeDistribution']['labels'][] = $topic;
            $chartData['timeDistribution']['minutes'][] = round($minutes, 1);
            $chartData['timeDistribution']['colors'][] = sprintf('#%06X', mt_rand(0, 0xFFFFFF)); // Random color
        }
        
        // Performance Trend Chart Data (sorted by date)
        usort($performanceTrend, function($a, $b) {
            return strtotime($a['date']) <=> strtotime($b['date']);
        });
        foreach ($performanceTrend as $point) {
            $chartData['performanceTrend']['dates'][] = date('M d', strtotime($point['date']));
            $chartData['performanceTrend']['scores'][] = $point['score'];
            $chartData['performanceTrend']['topics'][] = $point['topic'];
        }
        
        return [
            'analysis' => $analysis,
            'chartData' => $chartData,
            'metrics' => [
                'overallAverage' => $overallAverage,
                'improvementRate' => $improvementRate,
                'consistencyScore' => $consistencyScore,
                'totalQuizzes' => $totalQuizzes,
                'totalLessons' => $totalLessons,
                'completionRate' => $completionRate
            ]
        ];
    }
    
    /**
     * Extract weak areas from AI analysis
     */
    private function extractWeakAreas($analysis) {
        $weakAreas = [];
        
        // Simple regex to extract weak areas section
        if (preg_match('/WEAK AREAS:(.*?)(?=STRENGTHS:|RECOMMENDATIONS:|$)/s', $analysis, $matches)) {
            $section = $matches[1];
            preg_match_all('/[-•]\s*(.+?)(?=\n|$)/m', $section, $items);
            $weakAreas = array_slice(array_map('trim', $items[1]), 0, 5);
        }
        
        return $weakAreas;
    }
    
    /**
     * Extract recommendations from AI analysis
     */
    private function extractRecommendations($analysis) {
        $recommendations = [];
        
        if (preg_match('/RECOMMENDATIONS:(.*?)(?=LEARNING PATTERN:|NEXT STEPS:|$)/s', $analysis, $matches)) {
            $section = $matches[1];
            preg_match_all('/[-•]\s*(.+?)(?=\n|$)/m', $section, $items);
            $recommendations = array_map('trim', $items[1]);
        }
        
        return $recommendations;
    }
    
    /**
     * Store analysis in database
     */
    private function storeAnalysis($studentId, $analysis) {
        // Create table if not exists
        $this->pdo->exec("
            CREATE TABLE IF NOT EXISTS ai_performance_analysis (
                id INT AUTO_INCREMENT PRIMARY KEY,
                student_id INT NOT NULL,
                analysis_text TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_student_id (student_id)
            )
        ");
        
        $stmt = $this->pdo->prepare("
            INSERT INTO ai_performance_analysis (student_id, analysis_text)
            VALUES (?, ?)
        ");
        $stmt->execute([$studentId, $analysis]);
    }
}

// Handle requests
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';
    
    try {
        // Verify student is logged in
        if (!isset($_SESSION['user_id']) && !isset($_SESSION['student_id'])) {
            ob_clean();
            echo json_encode([
                'success' => false,
                'message' => 'Please log in to continue',
                'error' => 'NOT_LOGGED_IN'
            ]);
            exit;
        }
        
        // Use student_id if available, otherwise use user_id
        $studentId = $_SESSION['student_id'] ?? $_SESSION['user_id'];
        $assistant = new GeminiAssistant($GEMINI_API_KEY, $pdo);
        
        switch ($action) {
            case 'analyze_performance':
                $topic = $_POST['topic'] ?? null;
                $result = $assistant->analyzeStudentPerformance($studentId, $topic);
                ob_clean();
                echo json_encode($result);
                break;
                
            default:
                ob_clean();
                echo json_encode([
                    'success' => false,
                    'message' => 'Invalid action',
                    'error' => 'INVALID_ACTION'
                ]);
        }
        
    } catch (Exception $e) {
        error_log("Gemini Assistant Error: " . $e->getMessage());
        ob_clean();
        echo json_encode([
            'success' => false,
            'message' => 'Server error: ' . $e->getMessage(),
            'error' => 'SERVER_ERROR'
        ]);
    }
} else {
    ob_clean();
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method',
        'error' => 'INVALID_METHOD'
    ]);
}

// Clean up output buffer
ob_end_flush();
