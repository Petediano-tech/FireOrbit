import { Quiz } from './Quiz.js';
import { Notes } from './Notes.js';
import { Resources } from './Resources.js';
import { Flashcards } from './Flashcards.js';
import { Settings } from './Settings.js';
import { PDFViewer } from './PDFViewer.js';
import { AIChat } from './AIChat.js';

document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.getElementById('app-container');
    const settingsModal = document.getElementById('settings-modal');
    const settingsContent = document.getElementById('settings-content');
    const headerTitle = document.getElementById('header-title');
    const navButtons = document.querySelectorAll('.nav-btn');

    const routes = {
        'nav-quiz-btn': { loader: () => new Quiz(appContainer), title: 'Quiz' },
        'nav-notes-btn': { loader: () => new Notes(appContainer), title: 'My Notes' },
        'nav-ai-chat-btn': { loader: () => new AIChat(appContainer), title: 'AI Assistant' },
        'nav-flashcards-btn': { loader: () => new Flashcards(appContainer), title: 'Flashcards' },
        'nav-resources-btn': { loader: () => new Resources(appContainer), title: 'Resources' },
        'nav-pdf-btn': { loader: () => new PDFViewer(appContainer), title: 'PDF Viewer' }
    };

    const setActiveView = (viewId) => {
        headerTitle.textContent = routes[viewId].title;

        navButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(viewId).classList.add('active');

        routes[viewId].loader();
    };

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            setActiveView(btn.id);
        });
    });

    const openSettings = () => {
        settingsModal.style.display = 'block';
        new Settings(settingsContent);
    };

    const closeSettings = () => {
        settingsModal.style.display = 'none';
    };

    document.getElementById('settings-btn').addEventListener('click', openSettings);
    document.querySelector('.close-btn').addEventListener('click', closeSettings);

    window.addEventListener('click', (event) => {
        if (event.target == settingsModal) {
            closeSettings();
        }
    });

    setActiveView('nav-quiz-btn');
});
