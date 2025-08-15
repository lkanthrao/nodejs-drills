console.log("LK - running this in node not in browser. module 1")

//console.log(a);

var m2 = require('./module2');
console.log(m2.a)
console.log(m2.b)

m2()

var _ = require('underscore');

console.log(_) // this will list the library

var http = require('http');


var server = http.createServer(function (request,response){
	console.log('got a request');
	response.write('hi there');
	response.end();
})

server.listen(3000)