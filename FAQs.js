export class FAQs {
    constructor(container) {
        this.container = container;
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="settings-page">
                <h2>Frequently Asked Questions</h2>
                <div class="faq-item">
                    <h4>What is Smart Learn Malawi?</h4>
                    <p>Smart Learn Malawi is an all-in-one learning platform designed to help students with their studies.</p>
                </div>
                <div class="faq-item">
                    <h4>How do I use the flashcards?</h4>
                    <p>Navigate to the flashcards section, select a deck, and click on a card to flip it and see the answer.</p>
                </div>
            </div>
        `;
    }
}
