// js/modules/ui.js
class UI {
    constructor(game) {
        this.game = game;
        this.container_element = document.querySelector('.game');
        this.scoreX_element = document.getElementById('scoreX');
        this.scoreO_element = document.getElementById('scoreO');
        this.gameOverOverlay_element = document.getElementById('gameOverOverlay');
        this.gameOverMessage_element = document.getElementById('gameOverMessage');
        this.aiButton_element = document.getElementById('aiButton');
    }

    init() {
        this.draw();
        this.update_score();
    }

    draw() {
        this.container_element.innerHTML = this.game.board.map((element) => {
            const cellSymbol = element ? `<span>${element}</span>` : '';
            return `<div>${cellSymbol}</div>`;
        }).reduce((content, current) => content + current);
    }

    update_score() {
        this.scoreX_element.textContent = this.game.score.X;
        this.scoreO_element.textContent = this.game.score.O;
    }

    show_game_over(playerWon) {
        const currentSymbol = this.game.symbols.options[this.game.symbols.turn_index];
        if (playerWon) {
            this.gameOverMessage_element.innerHTML = `Player ${currentSymbol} wins!`;
        } else {
            this.gameOverMessage_element.innerHTML = "It's a draw!";
        }
        this.gameOverOverlay_element.classList.add('visible');
    }

    hide_game_over() {
        this.gameOverOverlay_element.classList.remove('visible');
    }

    stylize_winner_sequence(winner_sequence) {
        winner_sequence.forEach((position) => {
            this.container_element.querySelector(`div:nth-child(${position + 1})`).classList.add('winner');
        });
    }

    toggleAIButton(ai_mode) {
        this.aiButton_element.textContent = ai_mode ? 'Play vs Human' : 'Play vs AI';
        this.aiButton_element.classList.toggle('active');
    }
}

export default UI;
