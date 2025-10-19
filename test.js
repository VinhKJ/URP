import { calculateMbti } from './mbti_calculator.js';

document.addEventListener('DOMContentLoaded', async () => {
    const userName = localStorage.getItem('mbti_user_name');
    if (!userName) {
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('user-name').textContent = userName;

    const questionsContainer = document.getElementById('questions-container');
    const loader = document.getElementById('loader');
    const mbtiForm = document.getElementById('mbti-form');
    const validationMessage = document.getElementById('validation-message');

    let questions = [];

    async function loadQuestions() {
        try {
            const response = await fetch('questions.json');
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            questions = await response.json();
            renderQuestions();
            loader.style.display = 'none';
            mbtiForm.classList.remove('hidden');
        } catch (error) {
            loader.innerHTML = '<p class="text-red-500">Lỗi: Không thể tải được câu hỏi. Vui lòng thử lại.</p>';
        }
    }

    function renderQuestions() {
        questionsContainer.innerHTML = '';
        questions.forEach((q, index) => {
            const questionElement = document.createElement('div');
            questionElement.className = 'bg-white p-6 rounded-xl shadow-md shadow-slate-200/50';
            questionElement.innerHTML = `
                <p class="font-semibold text-lg text-slate-800 mb-4">${index + 1}. ${q.question}</p>
                <div class="space-y-3">
                    <div>
                        <input type="radio" id="q${q.id}a" name="question-${q.id}" value="a" class="sr-only">
                        <label for="q${q.id}a" class="choice-label flex items-center p-4 border border-slate-300 rounded-lg cursor-pointer">
                            <span class="font-bold text-blue-600 mr-4">A</span>
                            <span>${q.choices.a}</span>
                        </label>
                    </div>
                    <div>
                        <input type="radio" id="q${q.id}b" name="question-${q.id}" value="b" class="sr-only">
                        <label for="q${q.id}b" class="choice-label flex items-center p-4 border border-slate-300 rounded-lg cursor-pointer">
                            <span class="font-bold text-blue-600 mr-4">B</span>
                            <span>${q.choices.b}</span>
                        </label>
                    </div>
                </div>
            `;
            questionsContainer.appendChild(questionElement);
        });
    }

    mbtiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const answers = {};
        const formData = new FormData(mbtiForm);
        
        for(let i = 1; i <= questions.length; i++) {
            const answer = formData.get(`question-${i}`);
            if(answer) {
                answers[i] = answer;
            }
        }

        if (Object.keys(answers).length < questions.length) {
            validationMessage.textContent = 'Vui lòng trả lời tất cả các câu hỏi.';
            validationMessage.classList.remove('hidden');
            window.scrollTo(0, document.body.scrollHeight);
            return;
        }

        validationMessage.classList.add('hidden');

        const result = calculateMbti(answers);
        sessionStorage.setItem('mbti_result', result);
        window.location.href = 'result.html';
    });
    
    loadQuestions();
});
