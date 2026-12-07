const express = require('express');
const productRoutes = require('./product.routes');
const { logRequest } = require('./middleware');
const { errorResponder } = require('./error.middleware');

const app = express();
const port = 3000;

app.use(logRequest);

app.get('/', (request, response) => {
  response.type('text').send('response for GET request');
});

app.use(productRoutes);
app.use(errorResponder);

app.listen(port, '127.0.0.1', () => {
  console.log(`Server started at http://localhost:${port}/`);
});
