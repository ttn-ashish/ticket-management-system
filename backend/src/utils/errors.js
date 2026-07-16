const createError = (message, statusCode = 400, errors = null) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  if (errors) err.errors = errors;
  return err;
};

module.exports = { createError };
