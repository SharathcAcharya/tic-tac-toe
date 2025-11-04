// js/tic-tac-toe.js
import Game from './modules/game.js';
import UI from './modules/ui.js';
import AI from './modules/ai.js';

class TicTacToe {
    constructor() {
        this.game = new Game();
        this.ui = new UI(this.game);
        this.ai = new AI(this.game);
        this.ai_mode = false;

        // Add event listeners
        this.ui.container_element.addEventListener('click', (event) => {
            if (event.target.tagName === 'DIV' && !event.target.textContent) {
                const position = Array.from(this.ui.container_element.children).indexOf(event.target);
                this.make_play(position);
            }
        });
        document.querySelector('.btn[title="Restart this game"]').addEventListener('click', () => {
            this.restart();
        });
        this.ui.aiButton_element.addEventListener('click', () => {
            this.toggleAI();
        });
    }

    init() {
        this.ui.init();
    }

    start() {
        this.game.start();
        this.ui.draw();
        this.ui.hide_game_over();
    }

    restart() {
        if (this.game.is_game_over() || this.game.gameover) {
            this.start();
        } else if (confirm('Are you sure you want to restart this game?')) {
            this.start();
        }
    }

    toggleAI() {
        this.ai_mode = !this.ai_mode;
        this.ui.toggleAIButton(this.ai_mode);
        this.start();
    }

    make_play(position) {
        if (this.game.make_play(position)) {
            this.ui.draw();
            if (this.game.gameover) {
                this.ui.show_game_over(this.game.check_winning_sequences(this.game.symbols.options[this.game.symbols.turn_index]) >= 0);
                const winning_sequence = this.game.winning_sequences[this.game.check_winning_sequences(this.game.symbols.options[this.game.symbols.turn_index])];
                if(winning_sequence)
                    this.ui.stylize_winner_sequence(winning_sequence);
            } else if (this.ai_mode) {
                this.ai.play();
            }
            this.ui.update_score();
        }
    }
}

const tic_tac_toe = new TicTacToe();
tic_tac_toe.init();
