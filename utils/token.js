
const crypto = require('crypto');

// Generate a numeric token of given length using secure random bytes
function _randomNumeric(length) {
	const bytes = crypto.randomBytes(length);
	let num = '';
	for (let i = 0; i < bytes.length; i++) {
		// map byte to 0-9
		num += (bytes[i] % 10).toString();
	}
	// if extra digits generated, slice to requested length
	return num.slice(0, length);
}

// Generate a booking token.
// Example: BK-20260703-482931 (prefix-date-random)
function generateBookingToken(options = {}) {
	const prefix = options.prefix || 'BK';
	const date = options.date || new Date().toISOString().slice(0,10).replace(/-/g,'');
	const rand = _randomNumeric(options.randomLength || 6);
	return `${prefix}-${date}-${rand}`;
}

// Generate a ticket number.
// Example: TCK-482931-169 (prefix-random-shortChecksum)
function generateTicketNumber(options = {}) {
	const prefix = options.prefix || 'TCK';
	const rand = _randomNumeric(options.randomLength || 6);
	// add a short checksum derived from rand + timestamp to reduce collision risk
	const checksum = parseInt(crypto.createHash('sha1').update(rand + Date.now()).digest('hex').slice(0,6), 16) % 1000;
	const checksumStr = checksum.toString().padStart(3,'0');
	return `${prefix}-${rand}-${checksumStr}`;
}

module.exports = {
	generateBookingToken,
	generateTicketNumber,
};
