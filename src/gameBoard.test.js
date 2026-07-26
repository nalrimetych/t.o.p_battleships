import GameBoard from './gameBoard.js';

test('placing a ship', () => {
	let board = GameBoard();
	expect(board.placed_cells.size).toBe(0);
	expect(board.placeShip('carrier', [[0,0], [0,1], [0,2], [0,3], [0,4]])).toBe(true);
	expect(board.placed_cells.size).toBe(5);
});

test('receiving an attack', () => {
	let board = GameBoard();
	board.placeShip('carrier', [[0,0], [0,1], [0,2], [0,3], [0,4]]);

	expect(board.receiveAttack(1,0)).toBe(false);
	expect(board.receiveAttack(0,0)).toBe(true);
	expect(board.receiveAttack(0,1)).toBe(true);
	expect(board.receiveAttack(0,2)).toBe(true);
	expect(board.receiveAttack(0,3)).toBe(true);
	expect(board.receiveAttack(0,4)).toBe(true);
});

test('r dem ships sunk yet??', () => {
	let board = GameBoard();
	board.placeShip('carrier', [[0,0], [0,1], [0,2], [0,3], [0,4]]);

	expect(board.ships_all_sunk()).toBe(false);

	board.receiveAttack(0,0);
	board.receiveAttack(0,1);
	board.receiveAttack(0,2);
	board.receiveAttack(0,3);

	expect(board.ships_all_sunk()).toBe(false);

	board.receiveAttack(0,4);

	expect(board.ships_all_sunk()).toBe(true);
});
