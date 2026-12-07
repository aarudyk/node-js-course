const express = require('express');
const products = require('./products');
const { blockSpecialBrand } = require('./middleware');

const router = express.Router();

router.get('/products', (request, response) => {
  response.json(products);
});

router.get('/products/:brand', blockSpecialBrand, (request, response) => {
  const { brand } = request.params;
  const matchingProducts = products.filter((product) => product.brand === brand);

  response.json(matchingProducts);
});

router.get('/products/id/:id', (request, response) => {
  const { id } = request.params;
  const product = products.find((item) => String(item.id) === id);

  if (!product) {
    response.status(404).json({ message: 'Product not found' });
    return;
  }

  response.json(product);
});

router.get('/productswitherror', () => {
  const error = new Error('processing error');
  error.statusCode = 400;
  throw error;
});

module.exports = router;
