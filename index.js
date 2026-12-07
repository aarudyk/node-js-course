const http = require('node:http');

const port = 3000;
const homePage = '<h1>Hello World!</h1><h2>My name is aarudyk</h2>';
const pages = new Map([
  ['/about', '<h1>about us page</h1>'],
  ['/contact', '<h1>contact us page</h1>'],
]);

const server = http.createServer((request, response) => {
  const [pathname] = request.url.split('?', 1);

  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  response.end(pages.get(pathname) ?? homePage);
});

server.listen(port, '127.0.0.1', () => {
  console.log('Server started at http://localhost:3000/');
});
