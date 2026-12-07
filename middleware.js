function logRequest(request, response, next) {
  console.log(`Received a ${request.method} request to ${request.originalUrl}`);
  next();
}

function blockSpecialBrand(request, response, next) {
  if (request.params.brand === 'Brand C') {
    response.status(403).type('text').send('Unavailable Brand');
    return;
  }

  next();
}

module.exports = { logRequest, blockSpecialBrand };
