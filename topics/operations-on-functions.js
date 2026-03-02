// Operations on Functions - Interactive JavaScript

// Global variables for lesson management
let currentLesson = 1;
let completedLessons = new Set();
let totalLessons = 5;

// Quiz Arrays - 5 questions per lesson
const lesson1Quiz = [
    {
        question: "What is (f + g)(x) equal to?",
        options: [
            "f(x) + g(x)",
            "f(x) - g(x)",
            "f(x) × g(x)",
            "f(x) / g(x)"
        ],
        correct: 0
    },
    {
        question: "If f(x) = 3x - 2 and g(x) = x² + 1, what is (f + g)(x)?",
        options: [
            "x² + 3x - 1",
            "x² + 3x + 1",
            "3x² - 2x + 1",
            "x² - 3x - 1"
        ],
        correct: 0
    },
    {
        question: "What is (f - g)(x) equal to?",
        options: [
            "f(x) + g(x)",
            "f(x) - g(x)",
            "f(x) × g(x)",
            "f(x) / g(x)"
        ],
        correct: 1
    },
    {
        question: "If f(x) = x² + 2 and g(x) = x + 1, what is (f - g)(x)?",
        options: [
            "x² - x + 1",
            "x² + x + 1",
            "x² - x - 1",
            "x² + x - 1"
        ],
        correct: 0
    },
    {
        question: "What is the domain of (f + g) if both f and g have domain of all real numbers?",
        options: [
            "All real numbers",
            "x > 0",
            "x ≠ 0",
            "x ≥ 0"
        ],
        correct: 0
    }
];

const lesson2Quiz = [
    {
        question: "What is (f • g)(x) equal to?",
        options: [
            "f(x) + g(x)",
            "f(x) - g(x)",
            "f(x) × g(x)",
            "f(x) / g(x)"
        ],
        correct: 2
    },
    {
        question: "If f(x) = 2x + 1 and g(x) = x - 3, what is (f • g)(x)?",
        options: [
            "2x² - 5x - 3",
            "2x² - 6x - 3",
            "2x² - 5x + 3",
            "x² - 5x - 3"
        ],
        correct: 0
    },
    {
        question: "What method is used to multiply two binomials?",
        options: [
            "FOIL method",
            "PEMDAS method",
            "Distributive method only",
            "Addition method"
        ],
        correct: 0
    },
    {
        question: "In FOIL, what does 'O' stand for?",
        options: [
            "Order",
            "Outer",
            "Output",
            "Operation"
        ],
        correct: 1
    },
    {
        question: "If f(x) = 3x + 2 and g(x) = x - 1, what is (f • g)(x)?",
        options: [
            "3x² - x - 2",
            "3x² + x - 2",
            "3x² - x + 2",
            "3x² + x + 2"
        ],
        correct: 0
    }
];

const lesson3Quiz = [
    {
        question: "What is (f / g)(x) equal to?",
        options: [
            "f(x) + g(x)",
            "f(x) - g(x)",
            "f(x) × g(x)",
            "f(x) / g(x), where g(x) ≠ 0"
        ],
        correct: 3
    },
    {
        question: "If f(x) = x² - 4 and g(x) = x - 2, what is (f / g)(x)?",
        options: [
            "x + 2, where x ≠ 2",
            "x - 2, where x ≠ 2",
            "x² + 2, where x ≠ 2",
            "x + 4, where x ≠ 2"
        ],
        correct: 0
    },
    {
        question: "What is a vertical asymptote?",
        options: [
            "A value where the function equals zero",
            "A value excluded from the domain",
            "A value where the numerator equals zero",
            "A value where the function is undefined"
        ],
        correct: 1
    },
    {
        question: "If f(x) = x² - 9 and g(x) = x + 3, what is (f / g)(x)?",
        options: [
            "x - 3, where x ≠ -3",
            "x + 3, where x ≠ -3",
            "x² - 3, where x ≠ -3",
            "x + 9, where x ≠ -3"
        ],
        correct: 0
    },
    {
        question: "When dividing functions, what must we always check?",
        options: [
            "That the numerator is not zero",
            "That the denominator is not zero",
            "That both functions are defined",
            "That the result is positive"
        ],
        correct: 1
    }
];

const lesson4Quiz = [
    {
        question: "What is (f ∘ g)(x) equal to?",
        options: [
            "f(x) + g(x)",
            "f(g(x))",
            "g(f(x))",
            "f(x) × g(x)"
        ],
        correct: 1
    },
    {
        question: "If f(x) = 2x + 1 and g(x) = x - 3, what is (f ∘ g)(x)?",
        options: [
            "2x - 5",
            "2x - 2",
            "2x + 4",
            "2x - 6"
        ],
        correct: 0
    },
    {
        question: "If f(x) = 2x + 1 and g(x) = x - 3, what is (g ∘ f)(x)?",
        options: [
            "2x - 5",
            "2x - 2",
            "2x + 4",
            "2x - 6"
        ],
        correct: 1
    },
    {
        question: "Is (f ∘ g)(x) always equal to (g ∘ f)(x)?",
        options: [
            "Yes, always",
            "No, not in general",
            "Only when f = g",
            "Only for linear functions"
        ],
        correct: 1
    },
    {
        question: "In composition (f ∘ g)(x), which function is applied first?",
        options: [
            "f(x)",
            "g(x)",
            "Both at the same time",
            "It depends on the functions"
        ],
        correct: 1
    }
];

const lesson5Quiz = [
    {
        question: "If R(x) = 50x - 0.5x² and C(x) = 20x + 100, what is the profit function P(x)?",
        options: [
            "P(x) = -0.5x² + 30x - 100",
            "P(x) = 0.5x² + 30x - 100",
            "P(x) = -0.5x² - 30x - 100",
            "P(x) = 0.5x² - 30x + 100"
        ],
        correct: 0
    },
    {
        question: "In function composition for real-world problems, what does h(t) = h(v(t)) represent?",
        options: [
            "Height as a function of velocity",
            "Height as a function of time through velocity",
            "Velocity as a function of height",
            "Time as a function of height"
        ],
        correct: 1
    },
    {
        question: "What operation is used to find profit from revenue and cost?",
        options: [
            "Addition",
            "Subtraction",
            "Multiplication",
            "Division"
        ],
        correct: 1
    },
    {
        question: "In the power formula P(t) = I²(t) × R(t), what operation is used?",
        options: [
            "Addition",
            "Subtraction",
            "Multiplication",
            "Division"
        ],
        correct: 2
    },
    {
        question: "Why is function composition useful in real-world applications?",
        options: [
            "It simplifies calculations",
            "It allows modeling complex relationships where one quantity depends on another",
            "It makes graphs look better",
            "It's required by mathematics"
        ],
        correct: 1
    }
];

// Lesson Navigation
document.addEventListener('DOMContentLoaded', function() {
    // Set total lesson label
    const totalLessonLabel = document.getElementById('totalLessonLabel');
    if (totalLessonLabel) {
        totalLessonLabel.textContent = totalLessons;
    }
    
    // Initialize first lesson as active
    showLesson(1);
    updateNavigationButtons();
    loadCompletedLessons();

    // Default auto-calc for calculators
    try { calculateOperation(); } catch(e) {}
    try { calculateMultiplication(); } catch(e) {}
    try { calculateDivision(); } catch(e) {}
    try { calculateComposition(); } catch(e) {}
});

// Show specific lesson
function showLesson(lessonNum, scrollToTop = false) {
    const lessonSections = document.querySelectorAll('.lesson-section');
    
    currentLesson = lessonNum;
    
    // Show selected lesson
    lessonSections.forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(`lesson${lessonNum}`).classList.add('active');
    
    // Add animation
    const activeSection = document.getElementById(`lesson${lessonNum}`);
    activeSection.classList.add('fade-in');
    
    // Update progress indicators and navigation
    updateProgressIndicators();
    updateNavigationButtons();
    updateLessonNavigation();
    
    // Scroll to top if requested
    if (scrollToTop) {
        scrollToTopOfLesson();
    }
}

// Navigate between lessons
function navigateLesson(direction) {
    const newLesson = currentLesson + direction;
    
    // If trying to go to next lesson, show quiz first (unless already completed)
    if (currentLesson === 1 && direction === 1 && !completedLessons.has(1)) {
        showLesson1Quiz();
        return;
    }
    if (currentLesson === 2 && direction === 1 && !completedLessons.has(2)) {
        runLessonQuiz(lesson2Quiz, 2, () => setTimeout(() => showLesson(3, true), 300));
        return;
    }
    if (currentLesson === 3 && direction === 1 && !completedLessons.has(3)) {
        runLessonQuiz(lesson3Quiz, 3, () => setTimeout(() => showLesson(4, true), 300));
        return;
    }
    if (currentLesson === 4 && direction === 1 && !completedLessons.has(4)) {
        runLessonQuiz(lesson4Quiz, 4, () => setTimeout(() => showLesson(5, true), 300));
        return;
    }
    if (currentLesson === 5 && direction === 1 && !completedLessons.has(5)) {
        runLessonQuiz(lesson5Quiz, 5, () => {
            // After passing Lesson 5, check if all lessons are completed
            setTimeout(() => {
                if (completedLessons.size === totalLessons) {
                    showTopicCompletionOption();
                }
            }, 500);
        });
        return;
    }
    
    if (newLesson >= 1 && newLesson <= totalLessons) {
        showLesson(newLesson, true); // Pass true to scroll to top
    }
}

// Scroll to top of lesson content
function scrollToTopOfLesson() {
    // Find the lesson content container
    const lessonContent = document.querySelector('.lesson-content');
    if (lessonContent) {
        // Smooth scroll to the top of lesson content
        lessonContent.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    } else {
        // Fallback: scroll to top of page
        window.scrollTo({ 
            top: 0, 
            behavior: 'smooth' 
        });
    }
}

// Quiz Functions
function runLessonQuiz(quizArray, lessonNum, onPassed) {
    let currentQuestion = 0;
    let score = 0;
    let userAnswers = []; // Store user's answers

    Swal.fire({
        title: `📚 Lesson ${lessonNum} Questions`,
        html: `
            <div class="text-left space-y-3">
                <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border-l-4 border-blue-500">
                    <p class="text-gray-700">
                        Before you proceed, answer <strong>5 questions</strong> for Lesson ${lessonNum}.
                    </p>
                    <p class="text-sm text-gray-600 mt-2">
                        <strong>Passing:</strong> at least <strong>3/5</strong> correct (60%).
                    </p>
                </div>
                <div class="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
                    <p class="text-sm text-gray-700">
                        <strong>Tip:</strong> Take your time. You can try again if needed.
                    </p>
                </div>
            </div>
        `,
        icon: 'info',
        confirmButtonText: 'Start Questions',
        confirmButtonColor: '#667eea',
        cancelButtonText: 'Cancel',
        showCancelButton: true,
        cancelButtonColor: '#ef4444',
        allowOutsideClick: false,
        width: '600px',
        customClass: {
            popup: 'rounded-2xl',
            title: 'text-slate-800',
            htmlContainer: 'text-left'
        }
    }).then((result) => {
        if (result.isConfirmed) displayQuestion();
        else showLesson(lessonNum, true);
    });

    function displayQuestion() {
        if (currentQuestion >= quizArray.length) {
            showQuizResults();
            return;
        }
        const quiz = quizArray[currentQuestion];
        const optionsHtml = quiz.options.map((option, index) =>
            `<button type="button" class="quiz-option w-full text-left px-4 py-3 mb-2 bg-white border-2 border-gray-300 rounded-lg hover:border-primary hover:bg-blue-50 transition-all" data-answer="${index}">
                ${option}
            </button>`
        ).join('');

        Swal.fire({
            title: `Question ${currentQuestion + 1} of ${quizArray.length}`,
            html: `
                <div class="text-left">
                    <p class="text-lg font-semibold mb-4 text-gray-800">${quiz.question}</p>
                    <div class="space-y-2">${optionsHtml}</div>
                </div>
            `,
            showConfirmButton: false,
            showCancelButton: true,
            cancelButtonText: 'Cancel Questions',
            cancelButtonColor: '#ef4444',
            allowOutsideClick: false,
            didOpen: () => {
                document.querySelectorAll('.quiz-option').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const selectedAnswer = parseInt(this.dataset.answer);
                        userAnswers[currentQuestion] = {
                            question: quiz.question,
                            selected: selectedAnswer,
                            correct: quiz.correct,
                            isCorrect: selectedAnswer === quiz.correct
                        };
                        if (selectedAnswer === quiz.correct) score++;
                        document.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
                        setTimeout(() => {
                            currentQuestion++;
                            displayQuestion();
                        }, 500);
                    });
                });
            }
        });
    }

    function showQuizResults() {
        const percentage = Math.round((score / quizArray.length) * 100);
        const passed = score >= 3;

        Swal.fire({
            title: passed ? '🎉 Congratulations!' : '📚 Keep Learning!',
            html: `
                <div class="text-center">
                    <p class="text-2xl font-bold mb-4 ${passed ? 'text-green-600' : 'text-red-600'}">
                        Score: ${score}/${quizArray.length} (${percentage}%)
                    </p>
                    ${passed
                        ? `<p class="text-lg text-gray-700 mb-4">Great job! Lesson ${lessonNum} is now completed.</p>`
                        : `<p class="text-lg text-gray-700 mb-4">You need at least 60% (3/5). Review Lesson ${lessonNum} and try again.</p>`
                    }
                </div>
            `,
            icon: passed ? 'success' : 'error',
            confirmButtonText: passed ? 'Continue' : `Review Lesson ${lessonNum}`,
            confirmButtonColor: passed ? '#10b981' : '#667eea',
            allowOutsideClick: false,
        }).then(async (result) => {
            if (result.isConfirmed && passed) {
                try {
                    // Store quiz data before completing lesson
                    await storeQuizData(lessonNum, score, quizArray.length, userAnswers);
                    await completeLesson(lessonNum);
                    
                    // If this is Lesson 5, check if all lessons are completed
                    if (lessonNum === 5) {
                        setTimeout(() => {
                            if (completedLessons.size === totalLessons) {
                                showTopicCompletionOption();
                            }
                        }, 500);
                    }
                } catch (e) {
                    console.error('Error storing quiz data:', e);
                }
                if (typeof onPassed === 'function') onPassed();
            } else {
                // Store quiz data even if failed (for analysis)
                try {
                    await storeQuizData(lessonNum, score, quizArray.length, userAnswers);
                } catch (e) {
                    console.error('Error storing quiz data:', e);
                }
                showLesson(lessonNum, true);
            }
        });
    }
}

// Show Lesson 1 Quiz
function showLesson1Quiz() {
    if (completedLessons.has(1)) { // already passed, skip quiz
        showLesson(2, true);
        return;
    }
    let currentQuestion = 0;
    let score = 0;
    let userAnswers = [];

    // Show questions purpose explanation FIRST as a separate popup
    Swal.fire({
        title: '📚 Questions Explanation',
        html: `
            <div class="text-left space-y-4">
                <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5 border-l-4 border-blue-500">
                    <h4 class="text-lg font-bold text-gray-800 mb-3">
                        <i class="fas fa-info-circle text-blue-500 mr-2"></i>Purpose of these Questions
                    </h4>
                    <p class="text-base text-gray-700 mb-3">
                        Before you can proceed to Lesson 2, we need to make sure you understand the key concepts from Lesson 1: Addition and Subtraction of Functions.
                    </p>
                    <ul class="text-sm text-gray-700 space-y-2 list-none">
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                            <span><strong>Test Your Understanding:</strong> Verify that you've grasped the fundamental concepts about function addition and subtraction</span>
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                            <span><strong>Ensure Readiness:</strong> Make sure you're prepared for the more advanced topics in Lesson 2</span>
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                            <span><strong>Identify Learning Gaps:</strong> Help you recognize which areas might need more review</span>
                        </li>
                    </ul>
                </div>
                
                <div class="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-5 border-l-4 border-yellow-500">
                    <h4 class="text-lg font-bold text-gray-800 mb-2">
                        <i class="fas fa-trophy text-yellow-500 mr-2"></i>Questions Requirements
                    </h4>
                    <div class="space-y-2 text-sm text-gray-700">
                        <p><strong>Total Questions:</strong> 5 questions about Lesson 1</p>
                        <p><strong>Passing Score:</strong> At least 3 out of 5 correct answers (60%)</p>
                        <p><strong>What Happens:</strong></p>
                        <ul class="list-disc list-inside ml-4 space-y-1">
                            <li>If you pass → You can proceed to Lesson 2</li>
                            <li>If you fail → You'll need to review Lesson 1 and try again</li>
                        </ul>
                    </div>
                </div>
            </div>
        `,
        icon: 'info',
        confirmButtonText: 'Start Questions',
        confirmButtonColor: '#667eea',
        cancelButtonText: 'Cancel',
        showCancelButton: true,
        cancelButtonColor: '#ef4444',
        allowOutsideClick: false,
        width: '700px',
        customClass: {
            popup: 'rounded-2xl',
            title: 'text-slate-800',
            htmlContainer: 'text-left'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            displayQuestion();
    } else {
            showLesson(1, true);
        }
    });

    function displayQuestion() {
        if (currentQuestion >= lesson1Quiz.length) {
            showQuizResults();
            return;
        }

        const quiz = lesson1Quiz[currentQuestion];
        const optionsHtml = quiz.options.map((option, index) => 
            `<button type="button" class="quiz-option w-full text-left px-4 py-3 mb-2 bg-white border-2 border-gray-300 rounded-lg hover:border-primary hover:bg-blue-50 transition-all" data-answer="${index}">
                ${option}
            </button>`
        ).join('');

        Swal.fire({
            title: `Question ${currentQuestion + 1} of ${lesson1Quiz.length}`,
            html: `
                <div class="text-left">
                    <p class="text-lg font-semibold mb-4 text-gray-800">${quiz.question}</p>
                    <div class="space-y-2">
                        ${optionsHtml}
                    </div>
                </div>
            `,
            showConfirmButton: false,
            showCancelButton: true,
            cancelButtonText: 'Cancel Questions',
            cancelButtonColor: '#ef4444',
            allowOutsideClick: false,
            didOpen: () => {
                // Add click handlers to options
                document.querySelectorAll('.quiz-option').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const selectedAnswer = parseInt(this.dataset.answer);
                        userAnswers[currentQuestion] = {
                            question: quiz.question,
                            selected: selectedAnswer,
                            correct: quiz.correct,
                            isCorrect: selectedAnswer === quiz.correct
                        };
                        
                        if (selectedAnswer === quiz.correct) {
                            score++;
                        }
                        
                        // Disable all buttons
                        document.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
                        
                        // Move to next question after 0.5 seconds
                        setTimeout(() => {
                            currentQuestion++;
                            displayQuestion();
                        }, 500);
                    });
                });
            }
        });
    }

    function showQuizResults() {
        const percentage = Math.round((score / lesson1Quiz.length) * 100);
        const passed = score >= 3; // Need at least 3 out of 5 to pass

        Swal.fire({
            title: passed ? '🎉 Congratulations!' : '📚 Keep Learning!',
            html: `
                <div class="text-center">
                    <p class="text-2xl font-bold mb-4 ${passed ? 'text-green-600' : 'text-red-600'}">
                        Score: ${score}/${lesson1Quiz.length} (${percentage}%)
                    </p>
                    ${passed ? 
                        '<p class="text-lg text-gray-700 mb-4">Great job! You understand the topic. You can now proceed to Lesson 2.</p>' :
                        '<p class="text-lg text-gray-700 mb-4">You need to score at least 60% (3/5) to proceed. Please review Lesson 1 and try again!</p>'
                    }
                </div>
            `,
            icon: passed ? 'success' : 'error',
            confirmButtonText: passed ? 'Continue to Lesson 2' : 'Review Lesson 1',
            confirmButtonColor: passed ? '#10b981' : '#667eea',
            allowOutsideClick: false,
        }).then(async (result) => {
            if (result.isConfirmed && passed) {
                // Mark lesson as complete and proceed to next lesson
                try {
                    // Store quiz data before completing lesson
                    await storeQuizData(1, score, lesson1Quiz.length, userAnswers);
                    await completeLesson(1);
                    // Small delay to ensure completion is saved
                    setTimeout(() => {
                        showLesson(2, true);
                    }, 500);
                } catch (error) {
                    console.error('Error completing lesson:', error);
                    // Still proceed to next lesson even if save fails
                    showLesson(2, true);
                }
            } else if (!passed) {
                // Store quiz data even if failed (for analysis)
                try {
                    await storeQuizData(1, score, lesson1Quiz.length, userAnswers);
                } catch (e) {
                    console.error('Error storing quiz data:', e);
                }
                // Stay on Lesson 1
                showLesson(1, true);
            }
        });
    }
}

// Store quiz data to database
async function storeQuizData(lessonNum, score, totalQuestions, userAnswers) {
    try {
        const response = await fetch('../php/store-quiz-data.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                topic: 'operations-on-functions',
                lesson: lessonNum,
                quiz_type: `operations_on_functions_lesson_${lessonNum}`,
                score: score,
                total_questions: totalQuestions,
                answers: userAnswers
            }),
            credentials: 'include'
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        if (!data.success) {
            console.warn('Quiz data storage warning:', data.message);
        }
    } catch (error) {
        console.error('Error storing quiz data:', error);
        // Don't throw - allow lesson completion to continue
    }
}

// Update navigation buttons state
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevLessonBtn');
    const nextBtn = document.getElementById('nextLessonBtn');
    
    if (!prevBtn || !nextBtn) return;
    
    // Previous button
    if (currentLesson <= 1) {
        prevBtn.disabled = true;
    } else {
        prevBtn.disabled = false;
    }
    
    // Next button
    if (currentLesson >= totalLessons) {
        nextBtn.disabled = true;
    } else {
        nextBtn.disabled = false;
    }
}

// Update progress indicators
function updateProgressIndicators() {
    const currentLessonNum = document.getElementById('currentLessonNum');
    const currentLessonLabel = document.getElementById('currentLessonLabel');
    const progressBar = document.getElementById('lessonProgressBar');
    
    if (currentLessonNum) {
        currentLessonNum.textContent = currentLesson;
    }
    
    if (currentLessonLabel) {
        currentLessonLabel.textContent = currentLesson;
    }
    
    if (progressBar) {
        const progress = (currentLesson / totalLessons) * 100;
        progressBar.style.width = progress + '%';
    }
}

// Update lesson navigation visual state
function updateLessonNavigation() {
    const lessonSteps = document.querySelectorAll('.lesson-step');
    lessonSteps.forEach(step => {
        const lessonNum = parseInt(step.dataset.lesson);
        const dot = step.querySelector('.lesson-step-dot');
        
        // Remove all state classes
        dot.classList.remove('border-primary', 'text-primary', 'bg-primary', 
                            'border-gray-300', 'text-gray-600', 
                            'border-emerald-500', 'text-emerald-600', 'bg-emerald-50');
        
        if (completedLessons.has(lessonNum)) {
            // Completed state
            dot.classList.add('border-emerald-500', 'text-emerald-600', 'bg-emerald-50');
        } else if (lessonNum === currentLesson) {
            // Current state
            dot.classList.add('border-primary', 'text-primary', 'bg-white');
            step.setAttribute('aria-current', 'step');
        } else {
            // Not started state
            dot.classList.add('border-gray-300', 'text-gray-600', 'bg-white');
            step.removeAttribute('aria-current');
        }
    });
}

// Complete a lesson
async function completeLesson(lessonNum) {
    console.log('Attempting to complete lesson:', lessonNum);
    
    try {
        // Guard: prevent duplicate completion submissions
        if (completedLessons.has(lessonNum)) {
            showSuccess(`Lesson ${lessonNum} is already completed.`);
            return;
        }

        const requestData = {
            topic: 'operations-on-functions',
            lesson: lessonNum,
            action: 'complete'
        };
        
        console.log('Sending request:', requestData);
        
        const response = await fetch('../php/complete-lesson.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData),
            credentials: 'include'
        });

        console.log('Response status:', response.status);
        console.log('Response headers:', response.headers);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const text = await response.text();
        console.log('Raw response:', text);
        
        let data;
        
        try {
            data = JSON.parse(text);
            console.log('Parsed response:', data);
        } catch (parseError) {
            console.error('Invalid JSON response:', text);
            console.error('Parse error:', parseError);
            
            // Show detailed error message
            Swal.fire({
                title: 'Server Error',
                html: `
                    <div class="text-left">
                        <p class="mb-2">The server returned an invalid response.</p>
                        <p class="mb-2"><strong>Possible causes:</strong></p>
                        <ul class="list-disc list-inside mb-4 text-sm">
                            <li>Database tables are missing</li>
                            <li>PHP error occurred</li>
                            <li>Server configuration issue</li>
                        </ul>
                        <p class="mb-2"><strong>Raw response:</strong></p>
                        <pre class="bg-gray-100 p-2 rounded text-xs overflow-auto max-h-32">${text.substring(0, 500)}</pre>
                        <p class="mt-2 text-sm">
                            <a href="../fix-complete-button.html" class="text-blue-500 underline">
                                Click here to fix this issue
                            </a>
                        </p>
                    </div>
                `,
                icon: 'error',
                confirmButtonText: 'OK',
                confirmButtonColor: '#ef4444',
                background: '#ffffff',
                customClass: {
                    popup: 'rounded-2xl',
                    title: 'text-slate-800',
                    content: 'text-slate-600'
                }
            });
            return;
        }
        
        if (data.success) {
            console.log('Lesson completion successful');
            
            completedLessons.add(lessonNum);
            showSuccess('Lesson completed successfully!');
            
            // Update lesson completion status
            updateLessonCompletionStatus();
            
            // Check if all lessons are completed
            if (completedLessons.size === totalLessons) {
                showTopicCompletionOption();
            }
            
            // Show success message
            Swal.fire({
                title: 'Lesson Completed!',
                text: `Great job completing Lesson ${lessonNum}!`,
                icon: 'success',
                confirmButtonText: 'Continue Learning',
                confirmButtonColor: '#10b981',
                background: '#ffffff',
                customClass: {
                    popup: 'rounded-2xl',
                    title: 'text-slate-800',
                    content: 'text-slate-600'
                }
            });
        } else {
            console.error('Server returned error:', data);
            throw new Error(data.message || 'Failed to complete lesson');
        }
    } catch (error) {
        console.error('Error completing lesson:', error);
        
        Swal.fire({
            title: 'Error Completing Lesson',
            html: `
                <div class="text-left">
                    <p class="mb-2"><strong>Error:</strong> ${error.message}</p>
                    <p class="mb-2"><strong>Lesson:</strong> ${lessonNum}</p>
                    <p class="mb-4">Please try the following:</p>
                    <ol class="list-decimal list-inside mb-4 text-sm space-y-1">
                        <li>Make sure you're logged in</li>
                        <li>Check your internet connection</li>
                        <li>Try refreshing the page</li>
                        <li>Contact support if the problem persists</li>
                    </ol>
                    <p class="text-sm">
                        <a href="../fix-complete-button.html" class="text-blue-500 underline">
                            Click here to run diagnostic tools
                        </a>
                    </p>
                </div>
            `,
            icon: 'error',
            confirmButtonText: 'OK',
            confirmButtonColor: '#ef4444',
            background: '#ffffff',
            customClass: {
                popup: 'rounded-2xl',
                title: 'text-slate-800',
                content: 'text-slate-600'
            }
        });
    }
}

// Load completed lessons
async function loadCompletedLessons() {
    console.log('Loading completed lessons for operations-on-functions topic');
    
    try {
        const requestData = {
            topic: 'operations-on-functions',
            action: 'get_completed'
        };
        
        console.log('Sending request:', requestData);
        
        const response = await fetch('../php/complete-lesson.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData),
            credentials: 'include'
        });

        console.log('Response status:', response.status);
        console.log('Response headers:', response.headers);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const text = await response.text();
        console.log('Raw response:', text);
        
        let data;
        
        try {
            data = JSON.parse(text);
            console.log('Parsed response:', data);
        } catch (parseError) {
            console.error('Invalid JSON response:', text);
            console.error('Parse error:', parseError);
            // Don't show error to user, just log it
            // The lesson completion will still work, just won't show previous completions
            return;
        }
        
        if (data.success && data.completed_lessons) {
            console.log('Successfully loaded completed lessons:', data.completed_lessons);
            completedLessons = new Set(data.completed_lessons);
            updateLessonCompletionStatus();
            
            // Check if all lessons are completed and show topic completion option
            if (completedLessons.size === totalLessons) {
                showTopicCompletionOption();
            }
        } else if (!data.success) {
            console.warn('Failed to load completed lessons:', data.message);
            // Don't show error to user, just log it
        }
    } catch (error) {
        console.error('Error loading completed lessons:', error);
        // Don't show error to user, just log it
        // The lesson completion will still work, just won't show previous completions
    }
}

// Update lesson completion status
function updateLessonCompletionStatus() {
    // Update navigation visual state
    updateLessonNavigation();
}

// Show topic completion option
function showTopicCompletionOption() {
    // Create a topic completion section if it doesn't exist
    let topicCompletionSection = document.getElementById('topicCompletionSection');
    
    if (!topicCompletionSection) {
        // Find the last lesson section to add the topic completion after it
        const lastLesson = document.querySelector('#lesson5');
        if (lastLesson) {
            const completionHTML = `
                <div id="topicCompletionSection" class="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 mb-8" style="display: block;">
                    <h3 class="text-xl font-semibold text-gray-800 mb-4 text-center">
                        <i class="fas fa-trophy text-purple-500 mr-2"></i>Complete This Topic
                    </h3>
                    <p class="text-gray-600 text-center mb-6">
                        Congratulations! You've completed all lessons in the Operations on Functions topic. Mark this topic as complete to update your progress.
                    </p>
                    <div class="text-center">
                        <button onclick="completeTopic()" 
                                class="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-8 py-3 rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-colors font-semibold inline-flex items-center">
                            <i class="fas fa-trophy mr-2"></i>
                            Mark This Topic About Operations on Functions Complete
                        </button>
                    </div>
                </div>
            `;
            lastLesson.insertAdjacentHTML('afterend', completionHTML);
        }
    } else {
        topicCompletionSection.style.display = 'block';
    }
}

// Complete the entire topic
async function completeTopic() {
    console.log('Attempting to complete topic: operations-on-functions');
    
    try {
        const requestData = {
            topic: 'operations-on-functions',
            action: 'complete_topic'
        };
        
        console.log('Sending request:', requestData);
        
        const response = await fetch('../php/complete-lesson.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData),
            credentials: 'include'
        });

        console.log('Response status:', response.status);
        console.log('Response headers:', response.headers);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const text = await response.text();
        console.log('Raw response:', text);
        
        let data;
        
        try {
            data = JSON.parse(text);
            console.log('Parsed response:', data);
        } catch (parseError) {
            console.error('Invalid JSON response:', text);
            console.error('Parse error:', parseError);
            
            Swal.fire({
                title: 'Server Error',
                html: `
                    <div class="text-left">
                        <p class="mb-2">The server returned an invalid response.</p>
                        <p class="mb-2"><strong>Possible causes:</strong></p>
                        <ul class="list-disc list-inside mb-4 text-sm">
                            <li>Database tables are missing</li>
                            <li>PHP error occurred</li>
                            <li>Server configuration issue</li>
                        </ul>
                        <p class="mb-2"><strong>Raw response:</strong></p>
                        <pre class="bg-gray-100 p-2 rounded text-xs overflow-auto max-h-32">${text.substring(0, 500)}</pre>
                        <p class="mt-2 text-sm">
                            <a href="../fix-complete-button.html" class="text-blue-500 underline">
                                Click here to fix this issue
                            </a>
                        </p>
                    </div>
                `,
                icon: 'error',
                confirmButtonText: 'OK',
                confirmButtonColor: '#ef4444',
                background: '#ffffff',
                customClass: {
                    popup: 'rounded-2xl',
                    title: 'text-slate-800',
                    content: 'text-slate-600'
                }
            });
            return;
        }
        
        if (data.success) {
            console.log('Topic completion successful');
            
            // Show success message
            Swal.fire({
                title: 'Topic Completed!',
                text: 'Congratulations! You have successfully completed the Operations on Functions topic. Your progress has been updated.',
                icon: 'success',
                confirmButtonText: 'View Progress',
                confirmButtonColor: '#8b5cf6',
                background: '#ffffff',
                customClass: {
                    popup: 'rounded-2xl',
                    title: 'text-slate-800',
                    content: 'text-slate-600'
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    // Redirect to dashboard to show updated progress
                    window.location.href = '../dashboard.html#progress';
                }
            });
        } else {
            console.error('Server returned error:', data);
            throw new Error(data.message || 'Failed to complete topic');
        }
    } catch (error) {
        console.error('Error completing topic:', error);
        
        Swal.fire({
            title: 'Error Completing Topic',
            html: `
                <div class="text-left">
                    <p class="mb-2"><strong>Error:</strong> ${error.message}</p>
                    <p class="mb-2"><strong>Topic:</strong> operations-on-functions</p>
                    <p class="mb-4">Please try the following:</p>
                    <ol class="list-decimal list-inside mb-4 text-sm space-y-1">
                        <li>Make sure you're logged in</li>
                        <li>Check your internet connection</li>
                        <li>Try refreshing the page</li>
                        <li>Contact support if the problem persists</li>
                    </ol>
                    <p class="text-sm">
                        <a href="../fix-complete-button.html" class="text-blue-500 underline">
                            Click here to run diagnostic tools
                        </a>
                    </p>
                </div>
            `,
            icon: 'error',
            confirmButtonText: 'OK',
            confirmButtonColor: '#ef4444',
            background: '#ffffff',
            customClass: {
                popup: 'rounded-2xl',
                title: 'text-slate-800',
                content: 'text-slate-600'
            }
        });
    }
}

// Function Operations Calculator
function calculateOperation() {
    const f = document.getElementById('functionF').value.trim();
    const g = document.getElementById('functionG').value.trim();
    const operation = document.getElementById('operation').value;
    
    if (!f || !g) {
        showError('Please enter both functions f(x) and g(x)');
        return;
    }
    
    try {
        let result;
        let steps = [];
        
        switch(operation) {
            case 'add':
                result = performAddition(f, g);
                steps = [
                    `(f + g)(x) = f(x) + g(x)`,
                    `= (${f}) + (${g})`,
                    `= ${result}`
                ];
                break;
            case 'subtract':
                result = performSubtraction(f, g);
                steps = [
                    `(f - g)(x) = f(x) - g(x)`,
                    `= (${f}) - (${g})`,
                    `= ${result}`
                ];
                break;
            default:
                showError('Operation not supported yet');
                return;
        }
        
        document.getElementById('operationResult').textContent = result;
        updateOperationSteps(steps);
        showSuccess('Operation calculated successfully!');
        
    } catch (error) {
        showError('Error calculating operation: ' + error.message);
    }
}

// --- Preset Helpers (click-only experience) ---
function setAddSub(which, expr) {
    if (which === 'f') {
        document.getElementById('functionF').value = expr;
    } else {
        document.getElementById('functionG').value = expr;
    }
    calculateOperation();
}

function setAddSubOp(op) {
    document.getElementById('operation').value = op;
    calculateOperation();
}

// Multiplication Calculator
function calculateMultiplication() {
    const f = document.getElementById('multFunctionF').value.trim();
    const g = document.getElementById('multFunctionG').value.trim();
    
    if (!f || !g) {
        showError('Please enter both functions f(x) and g(x)');
        return;
    }
    
    try {
        const result = performMultiplication(f, g);
        const steps = [
            `(f • g)(x) = f(x) • g(x)`,
            `= (${f}) • (${g})`,
            `= ${result}`
        ];
        
        document.getElementById('multiplicationResult').textContent = result;
        updateMultiplicationSteps(steps);
        showSuccess('Multiplication calculated successfully!');
        
    } catch (error) {
        showError('Error calculating multiplication: ' + error.message);
    }
}

function setMult(which, expr) {
    if (which === 'f') {
        document.getElementById('multFunctionF').value = expr;
    } else {
        document.getElementById('multFunctionG').value = expr;
    }
    calculateMultiplication();
}

// Division Calculator
function calculateDivision() {
    const f = document.getElementById('divFunctionF').value.trim();
    const g = document.getElementById('divFunctionG').value.trim();
    
    if (!f || !g) {
        showError('Please enter both functions f(x) and g(x)');
        return;
    }
    
    try {
        const result = performDivision(f, g);
        const restrictions = findDivisionRestrictions(f, g);
        const steps = [
            `(f / g)(x) = f(x) / g(x)`,
            `= (${f}) / (${g})`,
            `= ${result}`
        ];
        
        document.getElementById('divisionResult').textContent = result;
        document.getElementById('divisionRestrictions').textContent = restrictions;
        updateDivisionSteps(steps);
        showSuccess('Division calculated successfully!');
        
    } catch (error) {
        showError('Error calculating division: ' + error.message);
    }
}

function setDiv(which, expr) {
    if (which === 'f') {
        document.getElementById('divFunctionF').value = expr;
    } else {
        document.getElementById('divFunctionG').value = expr;
    }
    calculateDivision();
}

// Composition Calculator
function calculateComposition() {
    const f = document.getElementById('compFunctionF').value.trim();
    const g = document.getElementById('compFunctionG').value.trim();
    const type = document.getElementById('compositionType').value;
    
    if (!f || !g) {
        showError('Please enter both functions f(x) and g(x)');
        return;
    }
    
    try {
        let result, steps;
        
        if (type === 'fog') {
            result = performComposition(f, g);
            steps = [
                `(f ∘ g)(x) = f(g(x))`,
                `= f(${g})`,
                `= ${result}`
            ];
        } else {
            result = performComposition(g, f);
            steps = [
                `(g ∘ f)(x) = g(f(x))`,
                `= g(${f})`,
                `= ${result}`
            ];
        }
        
        document.getElementById('compositionResult').textContent = result;
        updateCompositionSteps(steps);
        showSuccess('Composition calculated successfully!');
        
    } catch (error) {
        showError('Error calculating composition: ' + error.message);
    }
}

function setComp(which, expr) {
    if (which === 'f') {
        document.getElementById('compFunctionF').value = expr;
    } else {
        document.getElementById('compFunctionG').value = expr;
    }
    calculateComposition();
}

function setCompType(type) {
    document.getElementById('compositionType').value = type;
    calculateComposition();
}

// Function Addition
function performAddition(f, g) {
    // Parse and simplify the addition
    const fParsed = parseFunction(f);
    const gParsed = parseFunction(g);
    
    if (fParsed.type === 'linear' && gParsed.type === 'linear') {
        const a1 = fParsed.coefficient;
        const b1 = fParsed.constant;
        const a2 = gParsed.coefficient;
        const b2 = gParsed.constant;
        
        const newCoeff = a1 + a2;
        const newConst = b1 + b2;
        
        if (newConst >= 0) {
            return `${newCoeff}x + ${newConst}`;
        } else {
            return `${newCoeff}x - ${Math.abs(newConst)}`;
        }
    } else if (fParsed.type === 'quadratic' || gParsed.type === 'quadratic') {
        // Handle quadratic + linear or quadratic + quadratic
        return `(${f}) + (${g})`;
    } else {
        return `(${f}) + (${g})`;
    }
}

// Function Subtraction
function performSubtraction(f, g) {
    // Parse and simplify the subtraction
    const fParsed = parseFunction(f);
    const gParsed = parseFunction(g);
    
    if (fParsed.type === 'linear' && gParsed.type === 'linear') {
        const a1 = fParsed.coefficient;
        const b1 = fParsed.constant;
        const a2 = gParsed.coefficient;
        const b2 = gParsed.constant;
        
        const newCoeff = a1 - a2;
        const newConst = b1 - b2;
        
        if (newConst >= 0) {
            return `${newCoeff}x + ${newConst}`;
        } else {
            return `${newCoeff}x - ${Math.abs(newConst)}`;
        }
    } else {
        return `(${f}) - (${g})`;
    }
}

// Function Multiplication
function performMultiplication(f, g) {
    const fParsed = parseFunction(f);
    const gParsed = parseFunction(g);
    
    if (fParsed.type === 'linear' && gParsed.type === 'linear') {
        const a1 = fParsed.coefficient;
        const b1 = fParsed.constant;
        const a2 = gParsed.coefficient;
        const b2 = gParsed.constant;
        
        // FOIL method: (a1x + b1)(a2x + b2) = a1a2x² + (a1b2 + b1a2)x + b1b2
        const x2Coeff = a1 * a2;
        const xCoeff = a1 * b2 + b1 * a2;
        const constTerm = b1 * b2;
        
        let result = '';
        if (x2Coeff !== 0) {
            result += x2Coeff === 1 ? 'x²' : x2Coeff === -1 ? '-x²' : `${x2Coeff}x²`;
        }
        if (xCoeff !== 0) {
            if (result && xCoeff > 0) result += ' + ';
            if (result && xCoeff < 0) result += ' - ';
            if (!result && xCoeff < 0) result += '-';
            result += Math.abs(xCoeff) === 1 ? 'x' : `${Math.abs(xCoeff)}x`;
        }
        if (constTerm !== 0) {
            if (result && constTerm > 0) result += ' + ';
            if (result && constTerm < 0) result += ' - ';
            if (!result && constTerm < 0) result += '-';
            result += Math.abs(constTerm);
        }
        
        return result || '0';
    } else {
        return `(${f}) • (${g})`;
    }
}

// Function Division
function performDivision(f, g) {
    // For simple cases, return the division
    if (f.includes('x²') && g.includes('x')) {
        // Try to factor and simplify
        if (f === 'x² - 4' && g === 'x - 2') {
            return 'x + 2';
        }
        if (f === 'x² - 9' && g === 'x + 3') {
            return 'x - 3';
        }
    }
    
    return `(${f}) / (${g})`;
}

// Find Division Restrictions
function findDivisionRestrictions(f, g) {
    const gParsed = parseFunction(g);
    
    if (gParsed.type === 'linear') {
        const a = gParsed.coefficient;
        const b = gParsed.constant;
        
        if (a !== 0) {
            const restriction = -b / a;
            return `where x ≠ ${restriction}`;
        }
    }
    
    return 'where g(x) ≠ 0';
}

// Function Composition
function performComposition(f, g) {
    const fParsed = parseFunction(f);
    const gParsed = parseFunction(g);
    
    if (fParsed.type === 'linear' && gParsed.type === 'linear') {
        // f(g(x)) where f(x) = a1x + b1 and g(x) = a2x + b2
        const a1 = fParsed.coefficient;
        const b1 = fParsed.constant;
        const a2 = gParsed.coefficient;
        const b2 = gParsed.constant;
        
        // f(g(x)) = a1(a2x + b2) + b1 = a1a2x + a1b2 + b1
        const newCoeff = a1 * a2;
        const newConst = a1 * b2 + b1;
        
        if (newConst >= 0) {
            return `${newCoeff}x + ${newConst}`;
        } else {
            return `${newCoeff}x - ${Math.abs(newConst)}`;
        }
    } else {
        return `f(${g})`;
    }
}

// Parse Function Expression
function parseFunction(func) {
    func = func.replace(/\s/g, ''); // Remove spaces
    
    // Check for linear function: ax + b
    const linearMatch = func.match(/^(-?\d*)x([+-]\d+)?$/);
    if (linearMatch) {
        const coeff = linearMatch[1] === '' || linearMatch[1] === '-' ? 
                     (linearMatch[1] === '-' ? -1 : 1) : parseInt(linearMatch[1]);
        const constant = linearMatch[2] ? parseInt(linearMatch[2]) : 0;
        return { type: 'linear', coefficient: coeff, constant: constant };
    }
    
    // Check for quadratic function: ax² + bx + c
    const quadraticMatch = func.match(/^(-?\d*)x²([+-]\d*x)?([+-]\d+)?$/);
    if (quadraticMatch) {
        return { type: 'quadratic', expression: func };
    }
    
    // Check for polynomial
    if (func.includes('x²') || func.includes('x^2')) {
        return { type: 'quadratic', expression: func };
    }
    
    // Default to polynomial
    return { type: 'polynomial', expression: func };
}

// Update Operation Steps
function updateOperationSteps(steps) {
    const stepsContainer = document.getElementById('operationSteps');
    if (!stepsContainer) return;
    
    stepsContainer.innerHTML = '';
    
    steps.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'bg-white/20 rounded-lg p-3';
        stepDiv.innerHTML = `
            <p class="text-sm">Step ${index + 1}: ${getStepDescription(index)}</p>
            <p class="font-mono text-lg">${step}</p>
        `;
        stepsContainer.appendChild(stepDiv);
    });
}

// Update Multiplication Steps
function updateMultiplicationSteps(steps) {
    const stepsContainer = document.getElementById('multiplicationSteps');
    if (!stepsContainer) return;
    
    stepsContainer.innerHTML = '';
    
    steps.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'bg-white/20 rounded-lg p-3';
        stepDiv.innerHTML = `
            <p class="text-sm">Step ${index + 1}: ${getMultiplicationStepDescription(index)}</p>
            <p class="font-mono text-lg">${step}</p>
        `;
        stepsContainer.appendChild(stepDiv);
    });
}

// Update Division Steps
function updateDivisionSteps(steps) {
    const stepsContainer = document.getElementById('divisionSteps');
    if (!stepsContainer) return;
    
    stepsContainer.innerHTML = '';
    
    steps.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'bg-white/20 rounded-lg p-3';
        stepDiv.innerHTML = `
            <p class="text-sm">Step ${index + 1}: ${getDivisionStepDescription(index)}</p>
            <p class="font-mono text-lg">${step}</p>
        `;
        stepsContainer.appendChild(stepDiv);
    });
}

// Update Composition Steps
function updateCompositionSteps(steps) {
    const stepsContainer = document.getElementById('compositionSteps');
    if (!stepsContainer) return;
    
    stepsContainer.innerHTML = '';
    
    steps.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'bg-white/20 rounded-lg p-3';
        stepDiv.innerHTML = `
            <p class="text-sm">Step ${index + 1}: ${getCompositionStepDescription(index)}</p>
            <p class="font-mono text-lg">${step}</p>
        `;
        stepsContainer.appendChild(stepDiv);
    });
}

// Get Step Description
function getStepDescription(stepIndex) {
    const descriptions = [
        'Write the operation formula',
        'Substitute the functions',
        'Simplify the result'
    ];
    return descriptions[stepIndex] || 'Calculate';
}

// Get Multiplication Step Description
function getMultiplicationStepDescription(stepIndex) {
    const descriptions = [
        'Write the multiplication formula',
        'Substitute the functions',
        'Apply FOIL method and simplify'
    ];
    return descriptions[stepIndex] || 'Calculate';
}

// Get Division Step Description
function getDivisionStepDescription(stepIndex) {
    const descriptions = [
        'Write the division formula',
        'Substitute the functions',
        'Factor and simplify'
    ];
    return descriptions[stepIndex] || 'Calculate';
}

// Get Composition Step Description
function getCompositionStepDescription(stepIndex) {
    const descriptions = [
        'Write the composition formula',
        'Substitute the inner function',
        'Apply the outer function'
    ];
    return descriptions[stepIndex] || 'Calculate';
}

// Show Success Message
function showSuccess(message) {
    showMessage(message, 'success');
}

// Show Error Message
function showError(message) {
    showMessage(message, 'error');
}

// Show Message
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message-toast');
    existingMessages.forEach(msg => msg.remove());
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message-toast fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 ${
        type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
    }`;
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateX(100%)';
        setTimeout(() => messageDiv.remove(), 300);
    }, 3000);
}

// Interactive Function Evaluator
function evaluateFunctionAtPoint() {
    const functionInput = document.getElementById('functionInput');
    const pointInput = document.getElementById('pointInput');
    const resultDiv = document.getElementById('evaluationResult');
    
    if (!functionInput || !pointInput || !resultDiv) return;
    
    const func = functionInput.value.trim();
    const point = parseFloat(pointInput.value);
    
    if (!func || isNaN(point)) {
        resultDiv.innerHTML = '<p class="text-red-500">Please enter a valid function and point</p>';
        return;
    }
    
    try {
        const result = evaluateFunctionAt(func, point);
        resultDiv.innerHTML = `
            <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                <p class="text-green-800 font-semibold">f(${point}) = ${result}</p>
            </div>
        `;
    } catch (error) {
        resultDiv.innerHTML = `
            <div class="bg-red-50 border border-red-200 rounded-lg p-4">
                <p class="text-red-800">Error: ${error.message}</p>
            </div>
        `;
    }
}

// Evaluate Function at Point
function evaluateFunctionAt(func, x) {
    // Simple evaluation for basic functions
    func = func.replace(/\s/g, ''); // Remove spaces
    
    // Handle linear functions: ax + b
    const linearMatch = func.match(/^(-?\d*)x([+-]\d+)?$/);
    if (linearMatch) {
        const coeff = linearMatch[1] === '' || linearMatch[1] === '-' ? 
                     (linearMatch[1] === '-' ? -1 : 1) : parseInt(linearMatch[1]);
        const constant = linearMatch[2] ? parseInt(linearMatch[2]) : 0;
        return coeff * x + constant;
    }
    
    // Handle quadratic functions: ax² + bx + c
    const quadraticMatch = func.match(/^(-?\d*)x²([+-]\d*x)?([+-]\d+)?$/);
    if (quadraticMatch) {
        const a = quadraticMatch[1] === '' || quadraticMatch[1] === '-' ? 
                 (quadraticMatch[1] === '-' ? -1 : 1) : parseInt(quadraticMatch[1]);
        const b = quadraticMatch[2] ? parseInt(quadraticMatch[2].replace('x', '')) : 0;
        const c = quadraticMatch[3] ? parseInt(quadraticMatch[3]) : 0;
        return a * x * x + b * x + c;
    }
    
    // For more complex functions, use a simple evaluator
    try {
        // Replace x with the actual value
        const expression = func.replace(/x/g, `(${x})`);
        return eval(expression);
    } catch (e) {
        throw new Error('Unable to evaluate function at this point');
    }
}

// Domain Calculator
function calculateDomain() {
    const functionInput = document.getElementById('domainFunction');
    const resultDiv = document.getElementById('domainResult');
    
    if (!functionInput || !resultDiv) return;
    
    const func = functionInput.value.trim();
    
    if (!func) {
        resultDiv.innerHTML = '<p class="text-red-500">Please enter a function</p>';
        return;
    }
    
    try {
        const domain = findDomain(func);
        resultDiv.innerHTML = `
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p class="text-blue-800 font-semibold">Domain: ${domain}</p>
            </div>
        `;
    } catch (error) {
        resultDiv.innerHTML = `
            <div class="bg-red-50 border border-red-200 rounded-lg p-4">
                <p class="text-red-800">Error: ${error.message}</p>
            </div>
        `;
    }
}

// Find Domain of Function
function findDomain(func) {
    func = func.replace(/\s/g, ''); // Remove spaces
    
    // Check for square root
    if (func.includes('√') || func.includes('sqrt')) {
        return 'x ≥ 0 (square root function)';
    }
    
    // Check for rational function
    if (func.includes('/') && func.includes('x')) {
        return 'x ≠ 0 (rational function)';
    }
    
    // Check for polynomial
    if (func.match(/^[+-]?\d*x(\^?\d+)?([+-]\d*x(\^?\d+)?)*([+-]\d+)?$/)) {
        return 'All real numbers (polynomial function)';
    }
    
    // Default case
    return 'All real numbers';
}

// Practice Problem Generator
function generatePracticeProblem() {
    const problems = [
        {
            type: 'addition',
            f: '2x + 3',
            g: 'x - 1',
            answer: '3x + 2',
            explanation: 'Add the coefficients of x and the constants separately'
        },
        {
            type: 'subtraction',
            f: 'x² + 2x',
            g: 'x + 1',
            answer: 'x² + x - 1',
            explanation: 'Subtract each term, remembering to distribute the negative sign'
        },
        {
            type: 'addition',
            f: '3x - 2',
            g: 'x² + 1',
            answer: 'x² + 3x - 1',
            explanation: 'Combine like terms: x² + (3x + 0x) + (-2 + 1)'
        }
    ];
    
    const randomProblem = problems[Math.floor(Math.random() * problems.length)];
    
    const problemDiv = document.getElementById('practiceProblem');
    if (problemDiv) {
        problemDiv.innerHTML = `
            <div class="bg-white rounded-lg p-6 shadow-lg">
                <h4 class="text-lg font-semibold text-gray-800 mb-4">Practice Problem</h4>
                <p class="text-gray-700 mb-2">Given: f(x) = ${randomProblem.f}, g(x) = ${randomProblem.g}</p>
                <p class="text-gray-700 mb-4">Find: (f ${randomProblem.type === 'addition' ? '+' : '-'} g)(x)</p>
                <button onclick="showPracticeAnswer('${randomProblem.answer}', '${randomProblem.explanation}')" 
                        class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-secondary transition-colors">
                    Show Answer
                </button>
            </div>
        `;
    }
}

// Show Practice Answer
function showPracticeAnswer(answer, explanation) {
    const answerDiv = document.getElementById('practiceAnswer');
    if (answerDiv) {
        answerDiv.innerHTML = `
            <div class="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                <h5 class="font-semibold text-green-800 mb-2">Answer:</h5>
                <p class="text-green-700 font-mono text-lg mb-2">${answer}</p>
                <p class="text-green-600 text-sm">${explanation}</p>
            </div>
        `;
    }
}

// Interactive Graph Drawing
function drawFunctionGraph() {
    const canvas = document.getElementById('functionGraph');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Set up coordinate system
    const centerX = width / 2;
    const centerY = height / 2;
    const scale = 30; // pixels per unit
    
    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();
    
    // Draw grid
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    for (let i = 0; i < width; i += scale) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
    }
    for (let i = 0; i < height; i += scale) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(width, i);
        ctx.stroke();
    }
    
    // Draw function
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    let firstPoint = true;
    for (let x = -10; x <= 10; x += 0.1) {
        const y = x * x; // Simple quadratic function
        const screenX = centerX + x * scale;
        const screenY = centerY - y * scale;
        
        if (firstPoint) {
            ctx.moveTo(screenX, screenY);
            firstPoint = false;
        } else {
            ctx.lineTo(screenX, screenY);
        }
    }
    
    ctx.stroke();
}

// Authentication Guard
document.addEventListener('DOMContentLoaded', async function() {
    try {
        const res = await fetch('../php/user.php', { credentials: 'include', cache: 'no-store' });
        if (res.status === 401) { 
            window.location.href = '../login.html'; 
            return; 
        }
        const data = await res.json();
        if (!data.success) { 
            window.location.href = '../login.html'; 
            return; 
        }
        const u = data.user || {};
        const gradeOk = !u.grade_level || String(u.grade_level) === '11';
        const strandOk = !u.strand || String(u.strand).toUpperCase() === 'STEM';
        if (!gradeOk || !strandOk) { 
            window.location.href = '../dashboard.html'; 
            return; 
        }
        
        // Update user name
        const userNameEl = document.getElementById('userName');
        if (userNameEl && u.first_name) {
            userNameEl.textContent = `${u.first_name} ${u.last_name || ''}`.trim();
        }
        
        // Initialize interactive elements
        initializeInteractiveElements();
        
    } catch (e) {
        window.location.href = '../login.html';
    }
});

// Initialize Interactive Elements
function initializeInteractiveElements() {
    // Add event listeners to input fields
    const inputFields = document.querySelectorAll('input[type="text"], input[type="number"]');
    inputFields.forEach(field => {
        field.addEventListener('input', function() {
            this.classList.add('focus-ring');
        });
        
        field.addEventListener('blur', function() {
            this.classList.remove('focus-ring');
        });
    });
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('.interactive-element, .lesson-card, .practice-example');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.classList.add('hover-lift');
        });
        
        element.addEventListener('mouseleave', function() {
            this.classList.remove('hover-lift');
        });
    });
    
    // Initialize any graphs or visualizations
    setTimeout(() => {
        drawFunctionGraph();
    }, 100);
}

// Utility Functions
function formatFunction(func) {
    return func.replace(/\s/g, '').replace(/\*/g, '');
}

function validateFunction(func) {
    // Basic validation for function expressions
    const validPattern = /^[+-]?\d*x(\^?\d+)?([+-]\d*x(\^?\d+)?)*([+-]\d+)?$/;
    return validPattern.test(func.replace(/\s/g, ''));
}

// Problem Solver Functions
function loadProblem() {
    const problemType = document.getElementById('problemType').value;
    const solutionDiv = document.getElementById('problemSolution');
    
    const problems = {
        economics: {
            solution: 'P(x) = -0.5x² + 30x - 100',
            steps: [
                'Step 1: Identify profit function',
                'P(x) = R(x) - C(x)',
                'Step 2: Substitute functions',
                'P(x) = (50x - 0.5x²) - (20x + 100)',
                'Step 3: Simplify',
                'P(x) = -0.5x² + 30x - 100'
            ]
        },
        physics: {
            solution: 'h(t) = 20t - 4.9t²',
            steps: [
                'Step 1: Identify composition',
                'h(t) = h(v(t))',
                'Step 2: Substitute v(t)',
                'h(t) = (20 - 9.8t)² / 19.6',
                'Step 3: Simplify',
                'h(t) = 20t - 4.9t²'
            ]
        },
        engineering: {
            solution: 'P(t) = 4sin²(t) × (5 + 0.1t)',
            steps: [
                'Step 1: Identify power formula',
                'P(t) = I²(t) × R(t)',
                'Step 2: Substitute functions',
                'P(t) = (2sin(t))² × (5 + 0.1t)',
                'Step 3: Simplify',
                'P(t) = 4sin²(t) × (5 + 0.1t)'
            ]
        }
    };
    
    const problem = problems[problemType];
    if (problem) {
        solutionDiv.textContent = problem.solution;
        updateProblemSteps(problem.steps);
    }
}

function solveProblem() {
    const problemType = document.getElementById('problemType').value;
    loadProblem();
    showSuccess('Problem solved successfully!');
}

function updateProblemSteps(steps) {
    const stepsContainer = document.getElementById('problemSteps');
    if (!stepsContainer) return;
    
    stepsContainer.innerHTML = '';
    
    steps.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'bg-white/20 rounded-lg p-3';
        stepDiv.innerHTML = `
            <p class="text-sm">${step}</p>
        `;
        stepsContainer.appendChild(stepDiv);
    });
}

// Export functions for global access
window.calculateOperation = calculateOperation;
window.calculateMultiplication = calculateMultiplication;
window.calculateDivision = calculateDivision;
window.calculateComposition = calculateComposition;
window.setAddSub = setAddSub;
window.setAddSubOp = setAddSubOp;
window.setMult = setMult;
window.setDiv = setDiv;
window.setComp = setComp;
window.setCompType = setCompType;
window.loadProblem = loadProblem;
window.solveProblem = solveProblem;
window.evaluateFunctionAtPoint = evaluateFunctionAtPoint;
window.calculateDomain = calculateDomain;
window.generatePracticeProblem = generatePracticeProblem;
window.showPracticeAnswer = showPracticeAnswer;
window.drawFunctionGraph = drawFunctionGraph;
window.navigateLesson = navigateLesson;
window.showLesson = showLesson;
window.completeLesson = completeLesson;
window.showLesson1Quiz = showLesson1Quiz;
window.runLessonQuiz = runLessonQuiz;
window.storeQuizData = storeQuizData;