<?php
/**
 * Database schema setup for AI Learning Assistant
 * Run this file once to create necessary tables
 */

require_once 'db_connection.php';

try {
    // Table 1: Lesson Completions
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS lesson_completions (
            id INT AUTO_INCREMENT PRIMARY KEY,
            student_id INT NOT NULL,
            topic_name VARCHAR(100) NOT NULL,
            lesson_number INT NOT NULL,
            completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            time_spent_seconds INT DEFAULT 0,
            INDEX idx_student_topic (student_id, topic_name),
            FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
        )
    ");
    
    // Table 2: Study Sessions (for time tracking)
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS study_sessions (
            id INT AUTO_INCREMENT PRIMARY KEY,
            student_id INT NOT NULL,
            topic_name VARCHAR(100) NOT NULL,
            session_start TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            session_end TIMESTAMP NULL,
            time_spent_seconds INT DEFAULT 0,
            INDEX idx_student_topic (student_id, topic_name),
            FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
        )
    ");
    
    // Table 3: Quiz Attempts (if not exists)
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS quiz_attempts (
            id INT AUTO_INCREMENT PRIMARY KEY,
            student_id INT NOT NULL,
            quiz_type VARCHAR(100) NOT NULL,
            score INT NOT NULL,
            total_questions INT NOT NULL,
            time_taken_seconds INT DEFAULT 0,
            attempt_number INT DEFAULT 1,
            completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            answers_data TEXT NULL,
            INDEX idx_student_quiz (student_id, quiz_type),
            FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
        )
    ");
    
    // Table 4: AI Performance Analysis
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS ai_performance_analysis (
            id INT AUTO_INCREMENT PRIMARY KEY,
            student_id INT NOT NULL,
            analysis_text TEXT NOT NULL,
            weak_areas JSON NULL,
            recommendations JSON NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_student_created (student_id, created_at),
            FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
        )
    ");
    
    echo "✅ All tables created successfully!\n";
    echo "Tables created:\n";
    echo "- lesson_completions\n";
    echo "- study_sessions\n";
    echo "- quiz_attempts\n";
    echo "- ai_performance_analysis\n";
    
} catch (PDOException $e) {
    echo "❌ Error creating tables: " . $e->getMessage() . "\n";
}
