var a = 1;

module.exports = function() {
	console.log('function from module 2');
}

module.exports = function() {
	console.log('function test');
}

module.exports.a = a;
module.exports.b=2;

