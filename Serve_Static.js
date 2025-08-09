var express = require('express');
var app = express();


app.use((req, res, next) => {
  console.log(`Request for: ${req.originalUrl}`);
  next();
});


app.use(express.static('public'));


app.get('/', function (req, res) {
  res.send('You have successfully created second app!');
});


var server = app.listen(8081, function () {
  var host = 'localhost'; 
  var port = server.address().port;

  console.log("Example app listening at http://%s:%s", host, port);
});
