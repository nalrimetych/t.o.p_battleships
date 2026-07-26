import GameBoard from './gameBoard.js';

function Player(type) {
	let board = GameBoard();

	return {
		type,
		board,
	};
}

export default Player;

