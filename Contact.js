export class Contact {
    constructor(container) {
        this.container = container;
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="settings-page">
                <h2>Contact Us</h2>
                <p>We'd love to hear from you! If you have any questions, feedback, or suggestions, please don't hesitate to reach out.</p>
                <form>
                    <input type="text" placeholder="Your Name" required>
                    <input type="email" placeholder="Your Email" required>
                    <textarea placeholder="Your Message" rows="5" required></textarea>
                    <button type="submit">Send Message</button>
                </form>
            </div>
        `;
    }
}
