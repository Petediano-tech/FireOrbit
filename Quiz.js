export class Quiz {
    constructor(container) {
        this.container = container;
        this.questions = [];
        this.currentQuestion = 0;
        this.score = 0;
        this.loadQuestions();
    }

    async loadQuestions() {
        try {
            const response = await fetch('./questions.json');
            this.questions = await response.json();
            this.render();
        } catch (error) {
            console.error('Error loading questions:', error);
        }
    }

    render() {
        if (this.currentQuestion < this.questions.length) {
            const question = this.questions[this.currentQuestion];
            const options = Object.entries(question.answers).map(([key, value]) =>
                `<button class="option" data-answer="${key}">${value}</button>`
            ).join('');

            this.container.innerHTML = `
                <h2>${question.question}</h2>
                <div class="options-container">
                    ${options}
                </div>
            `;

            this.container.querySelectorAll('.option').forEach(option => {
                option.addEventListener('click', (e) => this.checkAnswer(e));
            });
        } else {
            this.showResults();
        }
    }

    checkAnswer(e) {
        const selectedAnswer = e.target.dataset.answer;
        const correctAnswer = this.questions[this.currentQuestion].correctAnswer;

        if (selectedAnswer === correctAnswer) {
            this.score++;
        }

        this.currentQuestion++;
        this.render();
    }

    showResults() {
        this.container.innerHTML = `
            <h2>Quiz Complete!</h2>
            <p>Your score: ${this.score} out of ${this.questions.length}</p>
        `;
    }
}
