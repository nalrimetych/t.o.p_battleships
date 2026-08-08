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

	for (let i=0; i<10; i++) {
		for (let j=0; j<10; j++) {
			let div = document.createElement('div');
			
			div.dataset.y = i;
			div.dataset.x = j;

			board.appendChild(div);

			cells.push(div);
		}
	}

	function displayBoard(fog) {
		cells.forEach(cell => {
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

		cells.forEach(cell => {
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
			if (game.gameState.isOver) return;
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

			[game.gameState.curr, game.gameState.next] = [game.gameState.next, game.gameState.curr];

			render();

			if (player.board.shipsAllSunk()) {
				gameOver(game.gameState);	
			}

			let turnSuccess = game.botsTurn();
			while (!turnSuccess) {
				turnSuccess = game.botsTurn();
			}
			render();
			if (turnSuccess.gameOver) {
				gameOver(game.gameState);
			}
		});
	}

	function boardReset() {
		player.board.reset();
	}


	return {
		displayBoard,
		boardInit,
		boardReset,
	};
}

function render() {
	playerDOM.displayBoard(false);
	computahDOM.displayBoard(false);

}

function gameOver() {
	let game_over = document.querySelector('.game_over');
	game_over.classList.add('active');
	game.gameState.isOver = true;
}

let game = Game();
game.populateTemporary();

let playerDOM = BoardDOM('.p1_board', game.p1);
let computahDOM = BoardDOM('.p2_board', game.p2);

playerDOM.boardInit(game);
computahDOM.boardInit(game);

playerDOM.displayBoard(false);
computahDOM.displayBoard(false);


let restart = document.querySelector('.restart');
restart.addEventListener('click', (e) => {
	let game_over = document.querySelector('.game_over');
	game_over.classList.remove('active');
	
	playerDOM.boardReset();
	computahDOM.boardReset();

	game.populateTemporary();
	game.gameState.isOver = false;
	game.gameState.curr = game.p1;
	game.gameState.next = game.p2;
	
	playerDOM.displayBoard(false);
	computahDOM.displayBoard(false);
});



