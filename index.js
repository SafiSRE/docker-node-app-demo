// index.js — simple Node HTTP server on port 3000
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Hej! This is my first docker containerized app in Linux build with Node.js and docker-compose in Docker!\n');
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
