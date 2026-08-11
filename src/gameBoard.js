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


	function placeShip(type, coords) {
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

	function getRandomNumber(min, max) {
		return Math.floor(Math.random() * (max - min + 1)) + min;
	}

	function checkParkingSpot(horizontal, y, x, length) {
		if ((horizontal && x + length > 10) || (horizontal && x + length > 10)) {
			return false;
		}
		for (let i=0; i<length; i++) {
			if (placed_cells.has(JSON.stringify( horizontal ? [y, x + i] : [y + i, x] ))) {
				return false;
			}
		}
		return true;
	}

	function randomShipsPlacement() {
		let shipsToPlace = [
			{type:'carrier',     length: 5},
			{type:'battleship',  length: 4},
			{type:'destroyer',   length: 3},
			{type:'submarine',   length: 3},
			{type:'patrol_boat', length: 2}
		];

		shipsToPlace.forEach(ship => {
			let horizontal = !!getRandomNumber(0, 1);

			let y = getRandomNumber(0, 10 - ship.length);
			let x = getRandomNumber(0, 10 - ship.length);
		
			while (!checkParkingSpot(horizontal, y, x, ship.length)) {
				y = getRandomNumber(0, 10 - ship.length);
				x = getRandomNumber(0, 10 - ship.length);
			}
			
			let coords = [];
			for (let i=0; i<ship.length; i++) {
				if (horizontal) {
					coords.push([y, x + i]);
				} else {
					coords.push([y + i, x]);
				}
			}

			let new_ship;
			try {
				new_ship = Ship(ship.type, ship.length, coords);
			} catch (error) {
				throw new Error(error.message);
			}
			
			placed_ships.set(ship.type, new_ship);
			coords.forEach( coord => {
				placed_cells.set(JSON.stringify(coord), new_ship);
			});
		});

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
		randomShipsPlacement,
		shipsAllSunk,
		getPositions,
		getMisses,
		getShips,
		getHits,
		reset,
		checkParkingSpot,
	};
}



export default GameBoard;
