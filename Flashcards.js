export class Flashcards {
    constructor(container) {
        this.container = container;
        this.decks = JSON.parse(localStorage.getItem('flashcardDecks')) || [];
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <h2>Flashcards</h2>
            <div id="flashcards-container">
                <div id="deck-list"></div>
                <div id="deck-view"></div>
            </div>
        `;
        this.renderDeckList();
    }

    renderDeckList() {
        const deckList = document.getElementById('deck-list');
        deckList.innerHTML = `
            <h3>Decks</h3>
            <input type="text" id="new-deck-name" placeholder="New deck name">
            <button id="add-deck-btn">Add Deck</button>
        `;
        this.decks.forEach((deck, index) => {
            const deckElement = document.createElement('div');
            deckElement.classList.add('deck-item');
            deckElement.textContent = deck.name;
            deckElement.addEventListener('click', () => this.renderDeckView(index));
            deckList.appendChild(deckElement);
        });

        document.getElementById('add-deck-btn').addEventListener('click', () => this.addDeck());
    }

    renderDeckView(deckIndex) {
        const deckView = document.getElementById('deck-view');
        const deck = this.decks[deckIndex];
        deckView.innerHTML = `
            <h3>${deck.name}</h3>
            <div id="card-list"></div>
            <div id="add-card-form">
                <input type="text" id="new-card-front" placeholder="Front of card">
                <input type="text" id="new-card-back" placeholder="Back of card">
                <button id="add-card-btn">Add Card</button>
            </div>
            <button id="review-deck-btn">Review Deck</button>
        `;

        const cardList = document.getElementById('card-list');
        deck.cards.forEach((card, cardIndex) => {
            const cardElement = document.createElement('div');
            cardElement.classList.add('flashcard-item');
            cardElement.textContent = `${card.front} - ${card.back}`;
            cardList.appendChild(cardElement);
        });

        document.getElementById('add-card-btn').addEventListener('click', () => this.addCard(deckIndex));
        document.getElementById('review-deck-btn').addEventListener('click', () => this.reviewDeck(deckIndex));
    }

    addDeck() {
        const newDeckName = document.getElementById('new-deck-name').value.trim();
        if (newDeckName) {
            this.decks.push({ name: newDeckName, cards: [] });
            this.saveDecks();
            this.renderDeckList();
        }
    }

    addCard(deckIndex) {
        const front = document.getElementById('new-card-front').value.trim();
        const back = document.getElementById('new-card-back').value.trim();
        if (front && back) {
            this.decks[deckIndex].cards.push({ front, back });
            this.saveDecks();
            this.renderDeckView(deckIndex);
        }
    }

    reviewDeck(deckIndex) {
        const deck = this.decks[deckIndex];
        if (deck.cards.length === 0) {
            alert("This deck is empty!");
            return;
        }

        let currentCard = 0;
        const deckView = document.getElementById('deck-view');
        const reviewCard = () => {
            deckView.innerHTML = `
                <div class="flashcard" id="review-card">
                    <div class="card-inner">
                        <div class="card-front"><p>${deck.cards[currentCard].front}</p></div>
                        <div class="card-back"><p>${deck.cards[currentCard].back}</p></div>
                    </div>
                </div>
                <button id="next-card-btn">Next Card</button>
            `;

            const card = document.getElementById('review-card');
            card.addEventListener('click', () => card.classList.toggle('is-flipped'));

            document.getElementById('next-card-btn').addEventListener('click', () => {
                currentCard = (currentCard + 1) % deck.cards.length;
                reviewCard();
            });
        };

        reviewCard();
    }

    saveDecks() {
        localStorage.setItem('flashcardDecks', JSON.stringify(this.decks));
    }
}
