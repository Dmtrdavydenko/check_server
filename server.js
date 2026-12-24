
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Бизнес-логика находится на сервере
function getHelloMessage() {
    return {
        message: 'Hello from Node.js server!',
        status: 'OK'
    };
}

const server = http.createServer((req, res) => {

    // Главная страница
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        fs.createReadStream(
            path.join(__dirname, 'index.html')
        ).pipe(res);

        return;
    }

    // API сервера
    if (req.method === 'GET' && req.url === '/api/hello') {
        const result = getHelloMessage();

        res.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        res.end(JSON.stringify(result));
        return;
    }

    // Неизвестный адрес
    res.writeHead(404);
    res.end('Not Found');
});

server.listen(PORT, () => {
    console.log(`Server: http://localhost:${PORT}`);
});
