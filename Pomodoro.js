export class Pomodoro {
    constructor(container) {
        this.container = container;
        this.timer = null;
        this.minutes = 25;
        this.seconds = 0;
        this.isWorkTime = true;
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <h2>Pomodoro Timer</h2>
            <div id="timer-display">25:00</div>
            <div id="timer-controls">
                <button id="start-btn">Start</button>
                <button id="stop-btn">Stop</button>
                <button id="reset-btn">Reset</button>
            </div>
        `;

        document.getElementById('start-btn').addEventListener('click', () => this.start());
        document.getElementById('stop-btn').addEventListener('click', () => this.stop());
        document.getElementById('reset-btn').addEventListener('click', () => this.reset());
    }

    start() {
        if (!this.timer) {
            this.timer = setInterval(() => this.updateTimer(), 1000);
        }
    }

    stop() {
        clearInterval(this.timer);
        this.timer = null;
    }

    reset() {
        this.stop();
        this.isWorkTime = true;
        this.minutes = 25;
        this.seconds = 0;
        this.updateDisplay();
    }

    updateTimer() {
        if (this.minutes === 0 && this.seconds === 0) {
            this.stop();
            this.isWorkTime = !this.isWorkTime;
            this.minutes = this.isWorkTime ? 25 : 5;
            // Play a sound
            const alarm = new Audio('https://www.soundjay.com/buttons/sounds/button-1.mp3');
            alarm.play();
        } else if (this.seconds === 0) {
            this.minutes--;
            this.seconds = 59;
        } else {
            this.seconds--;
        }
        this.updateDisplay();
    }

    updateDisplay() {
        const timerDisplay = document.getElementById('timer-display');
        timerDisplay.textContent = `${this.minutes.toString().padStart(2, '0')}:${this.seconds.toString().padStart(2, '0')}`;
    }
}
