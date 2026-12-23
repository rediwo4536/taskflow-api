
import http from 'node:http';

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200);
        res.end(JSON.stringify({
            message: 'Welcome to TaskFlow API - week 1',
            status: 'running'
        }));
    }

    else if (req.method === 'GET' && req.url === '/health') {
        res.writeHead(200);
        res.end(JSON.stringify({
            status: 'ok'
        }));
    }

    else {
        res.writeHead(404);
        res.end(JSON.stringify({
            message: 'Route not found'
        }));
    }
});

server.listen(PORT, () => {
    console.log(`TaskFlow API is running on http://localhost:${PORT}`);
});
 