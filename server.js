const http = require('http');
const fs = require('fs').promises;
const path = require('path');
const usersModule = require('./modules/users');

const PORT = process.env.PORT || 3000;
const HOST = '127.0.0.1';

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${HOST}:${PORT}`);
  const searchParams = url.searchParams;
  
  // Обработка запроса ?hello=<name>
  if (searchParams.has('hello')) {
    const name = searchParams.get('hello');
    
    if (!name || name.trim() === '') {
      response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Enter a name');
      return;
    }
    
    response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end(`Hello, ${name}.`);
    return;
  }
  
  // Обработка запроса ?users
  if (searchParams.has('users')) {
    try {
      const users = await usersModule.getUsers();
      response.writeHead(200, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify(users));
    } catch (error) {
      response.writeHead(500);
      response.end();
    }
    return;
  }
  
  // Обработка запроса без параметров
  if (Array.from(searchParams.keys()).length === 0) {
    response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Hello, World!');
    return;
  }
  
  // Все остальные случаи
  response.writeHead(500);
  response.end();
});

server.listen(PORT, HOST, () => {
  console.log(`Сервер запущен по адресу http://${HOST}:${PORT}`);
});

module.exports = server;