import Ship from './ship.js';

function GameBoard() {
	let missed_shots = new Set();
	let placed_cells = new Map();

	function placeShip(type, coords, horizontal, imageSrc) {
		let length;
		switch (type) {
			case 'carrier':
				length = 5;
				break;
			case 'battleship':
				length = 4;
				break;
			case 'destroyer':
			case 'submarine':
				length = 3;
				break;
			case 'patrol_boat':
				length = 2;
				break;
			default:
				break;
		}
		let new_ship;
		try {
			new_ship = Ship(type, length, coords);
		} catch (error) {
			throw new Error(error.message);
		}
		

		coords.forEach( coord => {
			placed_cells.set(JSON.stringify(coord), new_ship);
		});
		return true;
	}

	function receiveAttack(x, y) {
		if (!placed_cells.has(JSON.stringify([x, y]))) {
			missed_shots.add(JSON.stringify([x, y]));
			return false;
		}

		let hit_ship = placed_cells.get(JSON.stringify([x, y]));
		hit_ship.hit();
		return true;
	}

	function shipsAllSunk() {
		let ships = [...new Set(placed_cells.values())];
		return ships.every(ship => ship.isSunk());
	}

	function getPositions() {
		return placed_cells;
	}

	function getMisses() {
		return missed_shots;
	}

	return {
		placeShip,
		receiveAttack,
		shipsAllSunk,
		getPositions,
		getMisses,
	};
}



export default GameBoard;
