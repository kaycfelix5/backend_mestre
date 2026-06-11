const ApiError = require('../utils/ApiError');

function notFoundHandler(req, res, next) {
  next(new ApiError(404, `Rota inexistente: ${req.method} ${req.originalUrl}`));
}

module.exports = notFoundHandler;
