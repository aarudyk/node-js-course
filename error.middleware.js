function errorResponder(error, request, response, next) {
  if (response.headersSent) {
    return next(error);
  }

  const requestedStatus = error.statusCode ?? error.status;
  const status = Number.isInteger(requestedStatus) && requestedStatus >= 400 && requestedStatus <= 599
    ? requestedStatus
    : 500;
  const message = status < 500 ? error.message : 'Internal Server Error';

  response.status(status).json({ message });
}

module.exports = { errorResponder };
