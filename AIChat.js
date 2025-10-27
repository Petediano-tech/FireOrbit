export class AIChat {
    constructor(container) {
        this.container = container;
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="ai-chat-container">
                <div class="ai-chat-header">
                    <h2>Hello!</h2>
                    <p>How can I help you today?</p>
                </div>
                <div class="ai-avatar-container">
                    <div class="ai-avatar">
                        <div class="avatar-eye"></div>
                        <div class="avatar-eye"></div>
                    </div>
                </div>
                <div class="suggestion-chips">
                    <button class="suggestion-chip"><i class="fas fa-image"></i> Create an image</button>
                    <button class="suggestion-chip"><i class="fas fa-lightbulb"></i> Give me ideas</button>
                    <button class="suggestion-chip"><i class="fas fa-tasks"></i> Do the task</button>
                    <button class="suggestion-chip"><i class="fas fa-language"></i> Translate the text</button>
                </div>
                <div class="chat-input-area">
                    <button class="add-btn"><i class="fas fa-plus"></i></button>
                    <input type="text" placeholder="Ask me anything...">
                    <button class="mic-btn"><i class="fas fa-microphone"></i></button>
                </div>
            </div>
        `;
    }
}
