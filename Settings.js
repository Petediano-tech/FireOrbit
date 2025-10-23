import { About } from './About.js';
import { Contact } from './Contact.js';
import { Developers } from './Developers.js';
import { FAQs } from './FAQs.js';
import { Terms } from './Terms.js';

export class Settings {
    constructor(container) {
        this.container = container;
        this.render();
        this.loadInitialSettings();
    }

    render() {
        this.container.innerHTML = `
            <div id="settings-main-menu">
                 <div class="settings-list">
                    <button class="settings-item" data-page="faqs"><i class="fas fa-question-circle"></i> FAQs</button>
                    <button class="settings-item" data-page="terms"><i class="fas fa-file-contract"></i> Terms & Services</button>
                    <button class="settings-item" data-page="about"><i class="fas fa-info-circle"></i> About</button>
                    <button class="settings-item" data-page="contact"><i class="fas fa-envelope"></i> Contact Us</button>
                    <button class="settings-item" data-page="developers"><i class="fas fa-code"></i> Developers</button>
                </div>
                <div class="settings-section">
                    <h4>Appearance</h4>
                    <div class="settings-option">
                        <span>Dark Theme</span>
                        <label class="switch">
                            <input type="checkbox" id="dark-theme-toggle">
                            <span class="slider round"></span>
                        </label>
                    </div>
                    <div class="settings-option">
                        <span>Eye Care Mode</span>
                        <label class="switch">
                            <input type="checkbox" id="eye-care-toggle">
                            <span class="slider round"></span>
                        </label>
                    </div>
                    <div class="settings-option">
                        <span>Font</span>
                        <select id="font-select">
                            <option value="Poppins">Poppins</option>
                            <option value="Verdana">Verdana</option>
                            <option value="Georgia">Georgia</option>
                            <option value="Times New Roman">Times New Roman</option>
                        </select>
                    </div>
                </div>
            </div>
            <div id="settings-page-content" style="display: none;">
                <button id="back-to-settings"><i class="fas fa-arrow-left"></i> Back</button>
                <div id="settings-page-container"></div>
            </div>
        `;

        this.addEventListeners();
    }

    addEventListeners() {
        document.getElementById('dark-theme-toggle').addEventListener('change', this.toggleDarkTheme);
        document.getElementById('eye-care-toggle').addEventListener('change', this.toggleEyeCareMode);
        document.getElementById('font-select').addEventListener('change', this.changeFont);

        document.querySelectorAll('.settings-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.showPage(e.currentTarget.dataset.page);
            });
        });

        document.getElementById('back-to-settings').addEventListener('click', this.showMainMenu.bind(this));
    }

    loadInitialSettings() {
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        document.body.classList.toggle('dark-mode', isDarkMode);
        document.getElementById('dark-theme-toggle').checked = isDarkMode;

        const isEyeCareMode = localStorage.getItem('eyeCareMode') === 'true';
        document.body.classList.toggle('eye-care-mode', isEyeCareMode);
        document.getElementById('eye-care-toggle').checked = isEyeCareMode;

        const font = localStorage.getItem('font') || 'Poppins';
        document.body.style.setProperty('--font-family', font);
        document.getElementById('font-select').value = font;
    }

    toggleDarkTheme(e) {
        const isDarkMode = e.target.checked;
        document.body.classList.toggle('dark-mode', isDarkMode);
        localStorage.setItem('darkMode', isDarkMode);
    }

    toggleEyeCareMode(e) {
        const isEyeCareMode = e.target.checked;
        document.body.classList.toggle('eye-care-mode', isEyeCareMode);
        localStorage.setItem('eyeCareMode', isEyeCareMode);
    }

    changeFont(e) {
        const font = e.target.value;
        document.body.style.setProperty('--font-family', font);
        localStorage.setItem('font', font);
    }

    showPage(page) {
        document.getElementById('settings-main-menu').style.display = 'none';
        document.getElementById('settings-page-content').style.display = 'block';

        const pageContainer = document.getElementById('settings-page-container');
        switch (page) {
            case 'about':
                new About(pageContainer);
                break;
            case 'contact':
                new Contact(pageContainer);
                break;
            case 'developers':
                new Developers(pageContainer);
                break;
            case 'faqs':
                new FAQs(pageContainer);
                break;
            case 'terms':
                new Terms(pageContainer);
                break;
        }
    }

    showMainMenu() {
        document.getElementById('settings-main-menu').style.display = 'block';
        document.getElementById('settings-page-content').style.display = 'none';
    }
}
