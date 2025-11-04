// js/modules/game.js
class Game {
    constructor() {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.symbols = {
            options: ['O', 'X'],
            turn_index: 0,
            change: () => {
                this.symbols.turn_index = this.symbols.turn_index === 0 ? 1 : 0;
            }
        };
        this.score = {
            X: 0,
            O: 0
        };
        this.gameover = false;
        this.winning_sequences = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];
    }

    init() {
        this.start();
    }

    start() {
        this.board.fill('');
        this.gameover = false;
    }

    make_play(position) {
        if (this.gameover || this.board[position] !== '') return false;

        const currentSymbol = this.symbols.options[this.symbols.turn_index];
        this.board[position] = currentSymbol;

        const winning_sequences_index = this.check_winning_sequences(currentSymbol);
        if (winning_sequences_index >= 0) {
            this.game_is_over(true);
        } else if (this.is_game_over()) {
            this.game_is_over(false);
        } else {
            this.symbols.change();
        }
        return true;
    }

    check_winning_sequences(symbol) {
        for (let i in this.winning_sequences) {
            if (this.board[this.winning_sequences[i][0]] == symbol &&
                this.board[this.winning_sequences[i][1]] == symbol &&
                this.board[this.winning_sequences[i][2]] == symbol) {
                return i;
            }
        }
        return -1;
    }

    game_is_over(playerWon) {
        this.gameover = true;
        if (playerWon) {
            const currentSymbol = this.symbols.options[this.symbols.turn_index];
            this.score[currentSymbol]++;
        }
    }

    is_game_over() {
        return !this.board.includes('');
    }
}

export default Game;
