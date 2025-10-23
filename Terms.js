export class Terms {
    constructor(container) {
        this.container = container;
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="settings-page">
                <h2>Terms and Services</h2>
                <p>By using Smart Learn Malawi, you agree to our terms and services. Please read them carefully.</p>
                <p>1. You will not misuse the application or its services.</p>
                <p>2. All content provided is for educational purposes only.</p>
            </div>
        `;
    }
}
