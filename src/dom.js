import './styles.css';
import Game from './game.js';

let ships_images = {
	'carrier':     (await import('./carrier.jpg')).default,
	'battleship':  (await import('./battleship.jpg')).default,
	'destroyer':   (await import('./destroyer.jpg')).default,
	'submarine':   (await import('./submarine.jpg')).default,
	'patrol_boat': (await import('./patrol_boat.jpg')).default,
};

function BoardDOM(boardSelector, player) {
	let board = document.querySelector(boardSelector);

	let cells = [];

	function getLengthCells(y, x, length, horizontal) {
		let result = [];
		
		if (horizontal) {
			for (let i = x; i < Math.min(x+length, 10); i++) {
				result.push(cells[y][i]);
			}
		} else {
			for (let i = y; i < Math.min(y+length, 10); i++) {
				result.push(cells[i][x]);
			}
		}

		return result;
	}

	for (let i=0; i<10; i++) {
		let subarray = [];
		for (let j=0; j<10; j++) {
			let div = document.createElement('div');
			
			div.dataset.y = i;
			div.dataset.x = j;

			div.classList.add('cell');

			board.appendChild(div);

			subarray.push(div);
		}
		cells.push(subarray);
	}

	function toggleActive() {
		board.classList.toggle('active');
	}

	function displayBoard(fog) {
		cells.flat().forEach(cell => {
			cell.style.backgroundColor = '';
			cell.style.zIndex = '';
			cell.querySelectorAll('.miss_mark').forEach(m => m.remove());
		});

		board.querySelectorAll('.ship').forEach(ship => ship.remove());

		let positions = player.board.getPositions();

		let ships_positions = {
			'carrier':     [],
			'battleship':  [],
			'destroyer':   [],
			'submarine':   [],
			'patrol_boat': [],
		};

		let hits = player.board.getHits();
		let misses = player.board.getMisses();

		cells.flat().forEach(cell => {
			let y = Number(cell.dataset.y);
			let x = Number(cell.dataset.x);
			const key = JSON.stringify([y, x]);

			if (misses.has(key) && cell.querySelector('.miss_mark') == null) {
				let miss_mark = document.createElement('p');
				miss_mark.textContent = 'X';
				miss_mark.classList.add('miss_mark');
				miss_mark.style.fontSize = '25px';
				cell.appendChild(miss_mark);
				return;
			}

			if (!positions.has(key)) {
				return;
			}
			let ship_type = positions.get(key).type;
			ships_positions[ship_type].push([y, x]);

			if (hits.has(key)) {
				cell.style.backgroundColor = 'rgb(255, 0, 0, 0.5)';
				cell.style.zIndex = 1000;		
			}
		});
	
		const CELL_SIZE = 40;
		let placed_ships = player.board.getShips();
		Object.entries(ships_positions).forEach(([type, coords]) => {
			if (coords.length === 0) return;
			if (fog && !placed_ships.get(type).isSunk()) return;
			const horizontal = coords[0][0] == coords[1][0] ? true : false;
			const length = coords.length;
			let head_coords = coords[0];
			const ship = document.createElement('img');
			ship.src = ships_images[type];
			ship.classList.add('ship');
			ship.style.left = `${head_coords[1] * CELL_SIZE}px`;
			ship.style.top = `${head_coords[0] * CELL_SIZE}px`;

			if (horizontal) {
				ship.style.width = `${length * CELL_SIZE}px`;
				ship.style.height = `${CELL_SIZE}px`;
			} else {
				ship.style.height = `${length * CELL_SIZE}px`;
				ship.style.width = `${CELL_SIZE}px`;
			}

			board.appendChild(ship);
		});
	}

	function boardInit(game) {
		board.addEventListener('click', (e) => {
			if (game.gameState.phase != 'playing') return;
			const cell = e.target.closest('div');
			if (!cell || !board.contains(cell) || cell == board) return;
			if (game.gameState.curr == player) return;
			
			const y = Number(e.target.dataset.y);
			const x = Number(e.target.dataset.x);

			let misses = player.board.getMisses();
			let hits   = player.board.getHits();

			if (misses.has(JSON.stringify([y, x])) || 
				hits.has(JSON.stringify([y, x]))) return;

			player.board.receiveAttack(y, x);

			if (player.board.shipsAllSunk()) {
				gameOver(game.gameState.curr);	
			}

			[game.gameState.curr, game.gameState.next] = [game.gameState.next, game.gameState.curr];

			render();

			let turnSuccess = game.botsTurn();
			while (!turnSuccess) {
				turnSuccess = game.botsTurn();
			}
			render();
			if (turnSuccess.gameOver) {
				gameOver(game.gameState.next);
			}
		});
	}

	function boardReset() {
		player.board.reset();
	}


	return {
		board,
		displayBoard,
		boardInit,
		boardReset,
		toggleActive,
		getLengthCells,
	};
}

function render() {
	playerDOM.displayBoard(false);
	computahDOM.displayBoard(true);
}

function gameOver(winner_p) {
	let game_over = document.querySelector('.game_over');
	game_over.classList.add('active');
	game.gameState.phase = 'gameover';
	let winner = document.querySelector('.winner');
	winner.textContent = `${winner_p.type} won!!!`;
}

let game = Game();

let playerDOM = BoardDOM('.p1_board', game.p1);
let computahDOM = BoardDOM('.p2_board', game.p2);



function PlacementManager() {
	const shipsToPlace = [
		{type: 'carrier',     length: 5},
		{type: 'battleship',  length: 4},
		{type: 'destroyer',   length: 3},
		{type: 'submarine',   length: 3},
		{type: 'patrol_boat', length: 2},
	];

	const DOMSelectionShips = [];

	let currentShipElement = null;
	let currentShipIndex = -1;
	let numberOfShips  = 5;

	function reset() {
		currentShipIndex = -1;
		numberOfShips = 5;
		currentShipElement = null;
		setupShipsPlatter();
	}
	
	let ships_platter = document.querySelector('.ships_platter');

	function setupShipsPlatter() {
		for (const ship in shipsToPlace) {
			let ship_div = document.createElement('div');
			ship_div.dataset.index = ship;
			ship_div.classList.add('ship_choice');
			let ship_image = document.createElement('img');
			ship_image.style.width = `${shipsToPlace[ship].length * 40}px`;
			ship_image.style.height = '40px';
			ship_image.src = ships_images[shipsToPlace[ship].type];
			ship_div.appendChild(ship_image);
			ships_platter.appendChild(ship_div);

			DOMSelectionShips.push(ship_div);
		}
	}

	setupShipsPlatter();

	ships_platter.addEventListener('click', (e) => {
		let ship_selectee = e.target.closest('.ship_choice');

		if (!ship_selectee) return;

		let prev_ship_selectee = ships_platter.querySelector('.selected');

		if (prev_ship_selectee && prev_ship_selectee !== ship_selectee) {
			prev_ship_selectee.classList.remove('selected');
		}

		if (ship_selectee === prev_ship_selectee) {
			ship_selectee.classList.remove('selected');
			currentShipIndex = -1;
			currentShipElement = null;
		} else {
			ship_selectee.classList.add('selected');
			currentShipIndex = Number(ship_selectee.dataset.index);
			currentShipElement = ship_selectee;
		}
	});

	let currentHoveredCell  = null;
	let currentHoveredCells = [];
	let placingHorizontal   = true;

	document.addEventListener('keydown', (e) => {
		if (event.key === 'R' || event.key === 'r') {
			placingHorizontal = !placingHorizontal;
			if (currentHoveredCell != null) {
				deselectCells();
				selectCells();
			}
		}
	});

	function selectCells() {
		let y = Number(currentHoveredCell.dataset.y);
		let x = Number(currentHoveredCell.dataset.x);
		currentHoveredCells = playerDOM.getLengthCells(y, x, shipsToPlace[currentShipIndex].length, placingHorizontal);

		let color = 'green';
		
		if (currentHoveredCells.length < shipsToPlace[currentShipIndex].length) {
			color = 'red'
		}
		currentHoveredCells.forEach(cell => {
			cell.style.backgroundColor = color;
		});
	}

	function deselectCells() {
		currentHoveredCells.forEach( cell => {
			cell.style.backgroundColor = 'white';
		});
		
		currentHoveredCells = [];
	}


	playerDOM.board.addEventListener('mousemove', (e) => {
		if (game.gameState.phase != 'placement' || currentShipIndex < 0) {
			return;
		}
		const targetCell = e.target.closest('.cell');
		//hoveredCell.style.backgroundColor = 'green';

		if (currentHoveredCell && currentHoveredCell !== targetCell) {
			currentHoveredCell = null
			deselectCells();	
		}

		if (targetCell && targetCell !== currentHoveredCell) {
			currentHoveredCell = targetCell;
			selectCells();	
		}
	});

	playerDOM.board.addEventListener('mouseleave', () => {
		if (currentHoveredCell) {
			currentHoveredCell = null
			deselectCells();
		}
	});


	playerDOM.board.addEventListener('click', (e) => {
		if (game.gameState.phase != 'placement' || currentShipIndex < 0) return;
		const targetCell = e.target.closest('.cell');	
		let y = Number(targetCell.dataset.y);
		let x = Number(targetCell.dataset.x);
	
		let ship = shipsToPlace[currentShipIndex];

		if (!game.p1.board.checkParkingSpot(placingHorizontal, y, x, ship.length)) {
			console.log('out of bounds or theres a ship in the spot already');
			return;
		}

	
		let coords = [];
		for (let i = 0; i < ship.length; i++) {
			if (placingHorizontal) {
				coords.push([y, x + i]);
			} else {
				coords.push([y + i, x]);
			}
		}

		game.p1.board.placeShip(ship.type, coords);
		playerDOM.displayBoard(false);
		numberOfShips -= 1;
		currentShipIndex = -1;
		currentShipElement.remove();

		if (numberOfShips == 0) {
			placementDone();	
		}
	});

	function placementDone() {
		game.gameState.phase = 'playing';
		computahDOM.toggleActive();

		game.p2.board.randomShipsPlacement();

		playerDOM.boardInit(game);
		computahDOM.boardInit(game);

		render();
	}

	return {
		reset,
	};

}

let placementManager = PlacementManager();

window.xcom = placementManager;

let restart = document.querySelector('.restart');
restart.addEventListener('click', (e) => {
	let game_over = document.querySelector('.game_over');
	game_over.classList.remove('active');
	computahDOM.toggleActive();

	placementManager.reset();
	
	playerDOM.boardReset();
	computahDOM.boardReset();

	game.gameState.phase = 'placement';
	game.gameState.curr = game.p1;
	game.gameState.next = game.p2;
	
	render();
});



