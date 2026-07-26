import Ship from "./ship.js";



test('3-long boat vs 2 hits check', () => {
	let ahmed = Ship(3);
	ahmed.hit();
	ahmed.hit();

	expect(ahmed.isSunk()).toBe(false);
});

test('3-long boat vs 3 hits check', () => {
	let ahmed = Ship(3);
	ahmed.hit();
	ahmed.hit();
	ahmed.hit();
	
	expect(ahmed.isSunk()).toBe(true);
});
