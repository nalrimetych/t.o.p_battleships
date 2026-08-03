import Player from './player.js';


function Game(mode) {
	let p1 = Player('player');	
	let p2 = Player('computah');

	let gameState = {
		curr: p1,
		next: p2,
		isOver: false,
	};

	function populateTemporary() {
		//temporary shit////////////////////////////////////////////////////////////
		p1.board.placeShip('carrier', [
			[0,0],
			[0,1],
			[0,2],
			[0,3],
			[0,4]
		]);
		p1.board.placeShip('battleship', [
			[1,0],
			[1,1],
			[1,2],
			[1,3]
		]);
		p1.board.placeShip('destroyer', [
			[2,0],
			[2,1],
			[2,2]
		]);
		p1.board.placeShip('submarine', [
			[3,0],
			[3,1],
			[3,2]
		]);
		p1.board.placeShip('patrol_boat', [
			[4,0],
			[4,1]
		]);

		p2.board.placeShip('carrier', [
			[5,0],
			[5,1],
			[5,2],
			[5,3],
			[5,4]
		]);
		p2.board.placeShip('battleship', [
			[6,0],
			[6,1],
			[6,2],
			[6,3]
		]);
		p2.board.placeShip('destroyer', [
			[7,0],
			[7,1],
			[7,2]
		]);
		p2.board.placeShip('submarine', [
			[8,0],
			[8,1],
			[8,2]
		]);
		p2.board.placeShip('patrol_boat', [
			[9,0],
			[9,1]
		]);
		//////////////////////////////////////////////////////////////
	}


	return {
		p1,
		p2,
		gameState,
		populateTemporary,
	};
}

export default Game;


