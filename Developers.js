export class Developers {
    constructor(container) {
        this.container = container;
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="settings-page">
                <h2>Our Developers</h2>
                <p>This application was brought to life by a talented and dedicated team of developers:</p>
                <ul>
                    <li>- Lead Developer</li>
                    <li>- Frontend Developer</li>
                    <li>- UI/UX Designer</li>
                </ul>
            </div>
        `;
    }
}
