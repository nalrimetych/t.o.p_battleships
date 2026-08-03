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


		p2.board.place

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


