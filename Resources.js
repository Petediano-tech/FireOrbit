export class Resources {
    constructor(container) {
        this.container = container;
        this.resources = [];
        this.loadResources();
    }

    async loadResources() {
        try {
            const response = await fetch('./resources.json');
            this.resources = await response.json();
            this.render();
        } catch (error) {
            console.error('Error loading resources:', error);
        }
    }

    render() {
        this.container.innerHTML = `
            <h2>Resources</h2>
            <div id="resources-list"></div>
        `;
        const resourcesList = document.getElementById('resources-list');
        this.resources.forEach(resource => {
            const resourceElement = document.createElement('div');
            resourceElement.classList.add('resource');
            resourceElement.innerHTML = `
                <h3><a href="${resource.url}" target="_blank">${resource.title}</a></h3>
                <p>${resource.description}</p>
            `;
            resourcesList.appendChild(resourceElement);
        });
    }
}
