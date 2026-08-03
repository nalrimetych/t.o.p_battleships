import Ship from './ship.js';

function GameBoard() {
	let missed_shots = new Set();
	let hit_shots    = new Set();
	let placed_cells = new Map();
	let placed_ships = new Map();

	function reset() {
		missed_shots = new Set();
        hit_shots    = new Set();
        placed_cells = new Map();
        placed_ships = new Map();
	}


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
		
		placed_ships.set(type, new_ship);
		coords.forEach( coord => {
			placed_cells.set(JSON.stringify(coord), new_ship);
		});
		return true;
	}

	function receiveAttack(y, x) {
		if (!placed_cells.has(JSON.stringify([y, x]))) {
			missed_shots.add(JSON.stringify([y, x]));
			return false;
		}

		let hit_ship = placed_cells.get(JSON.stringify([y, x]));
		hit_ship.hit();
		hit_shots.add(JSON.stringify([y, x]));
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

	function getHits() {
		return hit_shots;
	}

	function getShips() {
		return placed_ships;
	}

	return {
		placeShip,
		receiveAttack,
		shipsAllSunk,
		getPositions,
		getMisses,
		getShips,
		getHits,
		reset,
	};
}



export default GameBoard;
