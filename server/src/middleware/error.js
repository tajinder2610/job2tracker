export class HttpError extends Error {
  constructor(status, message, fields) {
    super(message);
    Object.assign(this, { status, fields });
  }
}
export const notFound = (req, res, next) => next(new HttpError(404, 'Route not found'));

// Express 5 sends errors thrown in async handlers here
export function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message;
  if (err instanceof SyntaxError || err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Invalid JSON';
  }
  if (err.name === 'CastError') { status = 404; message = 'Not found'; }
  if (err.code === 11000) { status = 409; message = 'Email already registered'; }
  if (status === 500) { console.error(err); message = 'Something went wrong'; }
  res.status(status).json({ message, fields: err.fields });
}
