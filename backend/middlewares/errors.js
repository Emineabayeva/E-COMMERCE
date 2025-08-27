import ErrorHandler from "../utils/errorhandler.js";

export default (err, req, res, next) => {
  let error = {
    statusCode: err.statusCode || 500,
    message: err.message || "Internal Server Error"
  };

  if (err.name === "CastError") {
    error = new ErrorHandler(`Yalnış ID: ${err.path}`, 404);
  }

  if (process.env.NODE_ENV === "DEVELOPMENT") {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
      error: err,
      stack: err.stack
    });
  }

  if (process.env.NODE_ENV === "PRODUCTION") {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message
    });
  }

  // fallback
  return res.status(error.statusCode).json({
    success: false,
    message: error.message
  });
};