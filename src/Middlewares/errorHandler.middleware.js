import { ApiError } from "../Utils/ApiError.js";

// Error handling middleware
const errorHandler = (err, req, res, next) => {
  // Set default error status code
  let statusCode = 500;
  let message = "Internal Server Error";
  let errors = [];

  // Handle ApiError instances
  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
    errors = err.errors;
  }
  // Handle JWT errors
  else if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid or expired token";
  }
  // Handle Mongoose validation errors
  else if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation Error";
    errors = Object.values(err.errors).map((error) => error.message);
  }
  // Handle Mongoose duplicate key errors
  else if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyPattern)[0];
    message = `${field} already exists`;
  }
  // Handle Mongoose cast errors
  else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID format";
  }
  // Handle generic errors
  else if (err instanceof Error) {
    message = err.message;
  }

  // Log error in development
  if (process.env.NODE_ENV !== "production") {
    console.error("Error Details:", {
      status: statusCode,
      message,
      errors,
      stack: err.stack
    });
  }

  // Send error response
  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    errors,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack })
  });
};

export default errorHandler;
