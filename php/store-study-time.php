<?php
/**
 * Store Study Time for AI Analysis
 * Tracks how long students spend on each lesson
 */

session_start();
require_once 'config.php';

header('Content-Type: application/json');

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'User not logged in']);
    exit;
}

// Get JSON input
$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid input']);
    exit;
}

$user_id = $_SESSION['user_id'];
// Use user_id so AI performance and analytics can find data (session student_id is student number)
$student_id = $user_id;
$topic = $input['topic'] ?? '';
$study_time = $input['study_time'] ?? []; // Array of lesson => seconds

try {
    // Check database connection
    if (!$pdo) {
        throw new Exception('Database connection failed');
    }
    
    // Create study_time table if it doesn't exist
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS study_time (
            id INT AUTO_INCREMENT PRIMARY KEY,
            student_id INT NOT NULL,
            topic VARCHAR(100) NOT NULL,
            lesson_number INT NOT NULL,
            time_spent_seconds INT DEFAULT 0,
            last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            UNIQUE KEY unique_student_topic_lesson (student_id, topic, lesson_number),
            INDEX idx_student_topic (student_id, topic)
        )
    ");
    
    // Store/update study time for each lesson
    foreach ($study_time as $lessonNum => $seconds) {
        $stmt = $pdo->prepare("
            INSERT INTO study_time (student_id, topic, lesson_number, time_spent_seconds, last_updated)
            VALUES (?, ?, ?, ?, NOW())
            ON DUPLICATE KEY UPDATE 
                time_spent_seconds = time_spent_seconds + VALUES(time_spent_seconds),
                last_updated = NOW()
        ");
        $stmt->execute([$student_id, $topic, $lessonNum, $seconds]);
    }
    
    echo json_encode([
        'success' => true,
        'message' => 'Study time stored successfully'
    ]);
    
} catch (Exception $e) {
    error_log("Store Study Time Error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Failed to store study time: ' . $e->getMessage()
    ]);
}
?>
