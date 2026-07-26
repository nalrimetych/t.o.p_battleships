function Ship(type, length, coordinates) {
	let hits = 0;

	function hit() {
		hits++;
	}

	function isSunk() {
		if (hits >= length) {
			return true;
		}
		return false;
	}

	return {
		type,
		hit,
		isSunk,
	};

}


export default Ship;
