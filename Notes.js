export class Notes {
    constructor(container) {
        this.container = container;
        this.notes = JSON.parse(localStorage.getItem('notes')) || [];
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <h2>Notes</h2>
            <div id="notes-container">
                <textarea id="note-input" placeholder="Enter your note here..."></textarea>
                <button id="add-note-btn">Add Note</button>
                <div id="notes-list"></div>
            </div>
        `;

        document.getElementById('add-note-btn').addEventListener('click', () => this.addNote());
        this.renderNotes();
    }

    renderNotes() {
        const notesList = document.getElementById('notes-list');
        notesList.innerHTML = '';
        this.notes.forEach((note, index) => {
            const noteElement = document.createElement('div');
            noteElement.classList.add('note');
            noteElement.innerHTML = `
                <p>${note}</p>
                <button data-index="${index}" class="delete-note-btn">Delete</button>
            `;
            notesList.appendChild(noteElement);
        });

        document.querySelectorAll('.delete-note-btn').forEach(button => {
            button.addEventListener('click', (e) => this.deleteNote(e));
        });
    }

    addNote() {
        const noteInput = document.getElementById('note-input');
        const newNote = noteInput.value.trim();
        if (newNote) {
            this.notes.push(newNote);
            this.saveNotes();
            this.renderNotes();
            noteInput.value = '';
        }
    }

    deleteNote(e) {
        const index = e.target.dataset.index;
        this.notes.splice(index, 1);
        this.saveNotes();
        this.renderNotes();
    }

    saveNotes() {
        localStorage.setItem('notes', JSON.stringify(this.notes));
    }
}
