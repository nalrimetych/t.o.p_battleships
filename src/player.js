import GameBoard from './gameBoard.js';

function getRandomNumber(min, max) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

function Player(type) {
	let board = GameBoard();

	let bot_hits = [];

	function botsGuess() {
		let y = getRandomNumber(0, 9);
		let x = getRandomNumber(0, 9);

		return [y, x];
	}






	return {
		type,
		board,
		botsGuess,
	};
}

export default Player;

