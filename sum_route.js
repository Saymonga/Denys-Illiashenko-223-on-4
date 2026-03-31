const http = require('http');
const url = require('url');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (req.method === 'GET' && parsedUrl.pathname === '/sum') {
    const a = Number(parsedUrl.query.a);
    const b = Number(parsedUrl.query.b);

    if (isNaN(a) || isNaN(b)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'Invalid numbers' }));
    }

    const sum = a + b;

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ sum }));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

server.listen(port);