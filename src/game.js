import Player from './player.js';


function Game(mode) {
	let p1 = Player('player');	
	let p2 = Player('computah');

	let gameState = {
		phase: 'placement', // placement, playing, gameover
		curr: p1,
		next: p2,
	};


	function botsTurn() {
		if (gameState.isOver) return;

		let guess = gameState.curr.botsGuess();

		let y = guess[0];
		let x = guess[1];
		let player = gameState.next;

		let misses = player.board.getMisses();
		let hits   = player.board.getHits();

		if (misses.has(JSON.stringify([y, x])) || 
			hits.has(JSON.stringify([y, x]))) return false;

		player.board.receiveAttack(y, x);

		[gameState.curr, gameState.next] = [gameState.next, gameState.curr];

		return {
			attackedPlayer: player,
			guess: [y, x],
			gameOver: player.board.shipsAllSunk(),
		}
	}


	return {
		p1,
		p2,
		gameState,
		botsTurn,
	};
}

export default Game;


