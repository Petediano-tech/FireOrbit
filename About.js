export class About {
    constructor(container) {
        this.container = container;
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="settings-page">
                <h2>About Us</h2>
                <p>Smart Learn Malawi is a dedicated learning platform designed to provide students with a comprehensive suite of tools to enhance their educational journey. Our mission is to make learning more accessible, engaging, and effective for everyone.</p>
                <p>This application is proudly developed by a team of passionate developers committed to improving education through technology.</p>
            </div>
        `;
    }
}
