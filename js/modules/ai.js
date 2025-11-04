// js/modules/ai.js
class AI {
    constructor(game) {
        this.game = game;
    }

    play() {
        if (this.game.gameover) return;
        let available_positions = [];
        this.game.board.forEach((element, index) => {
            if (element === '') {
                available_positions.push(index);
            }
        });
        const move = available_positions[Math.floor(Math.random() * available_positions.length)];
        window.tic_tac_toe.make_play(move);
    }
}

export default AI;
