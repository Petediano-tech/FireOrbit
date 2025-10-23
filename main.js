import { Quiz } from './Quiz.js';
import { Pomodoro } from './Pomodoro.js';
import { Notes } from './Notes.js';
import { Resources } from './Resources.js';

document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.getElementById('app-container');

    const loadQuiz = () => {
        new Quiz(appContainer);
    };

    const loadPomodoro = () => {
        new Pomodoro(appContainer);
    };

    const loadNotes = () => {
        new Notes(appContainer);
    };

    const loadResources = () => {
        new Resources(appContainer);
    };

    document.getElementById('quiz-btn').addEventListener('click', loadQuiz);
    document.getElementById('pomodoro-btn').addEventListener('click', loadPomodoro);
    document.getElementById('notes-btn').addEventListener('click', loadNotes);
    document.getElementById('resources-btn').addEventListener('click', loadResources);

    // Load the quiz by default
    loadQuiz();
});
