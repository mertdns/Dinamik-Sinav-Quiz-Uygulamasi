import { questionModules } from './questions.js';

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedMode = '';

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const modeSelection = document.getElementById('mode-selection');
const questionText = document.getElementById('question-text');
const maddelerContainer = document.getElementById('maddeler-container');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const questionCountDisplay = document.getElementById('question-count');
const scoreDisplay = document.getElementById('score-display');

const finalScoreEl = document.getElementById('final-score');
const totalQuestionsStat = document.getElementById('total-questions-stat');
const wrongAnswersStat = document.getElementById('wrong-answers-stat');
const restartBtn = document.getElementById('restart-btn');

// Dinamik olarak mod butonlarını oluştur
// Dinamik olarak mod butonlarını oluştur
function renderModeButtons() {
    modeSelection.innerHTML = '';
    
    // Premium gradients for dynamic modules
    const dynamicGradients = [
        'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)', // Pink/Rose
        'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)', // Emerald/Blue
        'linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)', // Violet/Fuchsia
        'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)', // Cyan/Blue
        'linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)', // Rose/Orange
        'linear-gradient(135deg, #14b8a6 0%, #0ea5e9 100%)'  // Teal/Sky
    ];

    questionModules.forEach((module, index) => {
        const btn = document.createElement('button');
        btn.classList.add('mode-btn');
        btn.dataset.mode = module.id;
        
        // Assign a gradient cyclically based on index
        btn.style.background = dynamicGradients[index % dynamicGradients.length];
        
        btn.innerHTML = `<span class="icon">${module.icon}</span> ${module.title}`;
        btn.addEventListener('click', () => startQuiz(module.id));
        
        modeSelection.appendChild(btn);
    });
    // Karışık modunu ekle (Her zaman Turuncu) - Sadece birden fazla modül varsa
    if (questionModules.length > 1) {
        const mixedBtn = document.createElement('button');
        mixedBtn.classList.add('mode-btn', 'mixed-btn');
        mixedBtn.dataset.mode = 'mixed';
        mixedBtn.style.background = 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)';
        mixedBtn.innerHTML = `<span class="icon">🎓</span> Tümünü Karıştır`;
        mixedBtn.addEventListener('click', () => startQuiz('mixed'));
        
        modeSelection.appendChild(mixedBtn);
    }
}

// Başlangıçta butonları oluştur
renderModeButtons();

nextBtn.addEventListener('click', handleNextQuestion);
restartBtn.addEventListener('click', resetQuiz);

// Utility to shuffle an array
function shuffleArray(array) {
    const newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
}

function startQuiz(mode) {
    selectedMode = mode;
    let questionsPool = [];
    
    // Choose dataset based on the mode
    if (mode === 'mixed') {
        questionsPool = questionModules.flatMap(module => module.questions);
    } else {
        const selectedModule = questionModules.find(m => m.id === mode);
        if (selectedModule) {
            questionsPool = [...selectedModule.questions];
        }
    }

    // Shuffle and load all questions for the session
    currentQuestions = shuffleArray(questionsPool);
    
    currentQuestionIndex = 0;
    score = 0;
    
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');

    loadQuestion();
}

function loadQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    // Update stats
    questionCountDisplay.textContent = `Soru: ${currentQuestionIndex + 1}/${currentQuestions.length}`;
    scoreDisplay.textContent = `Puan: ${score}`;
    
    // Update progress bar
    const progress = ((currentQuestionIndex) / currentQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    // Render question and options
    questionText.textContent = question.soru;
    
    // Render maddeler if exists
    maddelerContainer.innerHTML = '';
    if (question.maddeler && question.maddeler.length > 0) {
        maddelerContainer.classList.remove('hidden');
        question.maddeler.forEach(madde => {
            const p = document.createElement('div');
            p.textContent = madde;
            maddelerContainer.appendChild(p);
        });
    } else {
        maddelerContainer.classList.add('hidden');
    }

    optionsContainer.innerHTML = '';
    
    question.secenekler.forEach(optionText => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = optionText;
        btn.addEventListener('click', () => selectOption(btn, optionText, question.cevap));
        optionsContainer.appendChild(btn);
    });
    
    nextBtn.disabled = true;
}

function selectOption(selectedBtn, selectedText, correctText) {
    const allOptions = optionsContainer.querySelectorAll('.option-btn');
    
    allOptions.forEach(btn => {
        btn.disabled = true;
        // Highlight the correct answer
        if (btn.textContent.trim() === correctText.trim()) {
            btn.classList.add('correct');
        }
    });
    
    // If chosen answer is correct, increase score
    if (selectedText.trim() === correctText.trim()) {
        score++;
        scoreDisplay.textContent = `Puan: ${score}`;
    } else {
        selectedBtn.classList.add('wrong');
    }
    
    // Automatically enable next button after choosing
    nextBtn.disabled = false;
}

function handleNextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        // Reached the end
        // Also fill the progress bar to 100% at the end briefly
        progressBar.style.width = `100%`;
        setTimeout(() => {
            showResults();
        }, 300);
    }
}

function showResults() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    finalScoreEl.textContent = score;
    totalQuestionsStat.textContent = currentQuestions.length;
    wrongAnswersStat.textContent = currentQuestions.length - score;
}

function resetQuiz() {
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
}
