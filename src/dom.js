import "./styles.css";

function BoardDOM(boardSelector) {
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

	async function displayBoard(positions) {
		let ships_positions = {
			'carrier':     [],
			'battleship':  [],
			'destroyer':   [],
			'submarine':   [],
			'patrol_boat': [],
		};

		let ships_images = {
			'carrier':     (await import('./carrier.jpg')).default,
			'battleship':  (await import('./battleship.jpg')).default,
			'destroyer':   (await import('./destroyer.jpg')).default,
			'submarine':   (await import('./submarine.jpg')).default,
			'patrol_boat': (await import('./patrol_boat.jpg')).default,
		};

		cells.forEach(cell => {
			const key = JSON.stringify([
				Number(cell.dataset.y),
				Number(cell.dataset.x),
			]);
			if (!positions.has(key)) {
				return;
			}
			let ship_type = positions.get(key).type;
			ships_positions[ship_type].push([
				Number(cell.dataset.y),
				Number(cell.dataset.x),
			]);
		});
	
		const CELL_SIZE = 40;
		Object.entries(ships_positions).forEach(([type, coords]) => {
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

	function boardInit(gameState, player) {
		board.addEventListener('click', (e) => {
			const cell = e.target.closest('div');
			if (!cell || !board.contains(cell) || cell == board) return;
			if (gameState.curr == player) return;
			
			let misses = player.board.getMisses();


			const y = e.target.dataset.y;
			const x = e.target.dataset.x;
		
			console.log(gameState.curr.type + " attacked " + y + " " + x + " cell");
			e.target.style.backgroundColor = 'rgb(255, 0, 0, 0.5)';
			e.target.style.zIndex = 1000;		

			[gameState.curr, gameState.next] = [gameState.next, gameState.curr];
			
		});
	}

	return {
		displayBoard,
		boardInit,
	};
}

export default BoardDOM;
