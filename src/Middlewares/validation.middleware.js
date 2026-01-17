import { ApiError } from "../Utils/ApiError.js";

// Validation middleware factory
export const validateRequest = (schema) => {
  return (req, res, next) => {
    try {
      const { error, value } = schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true
      });

      if (error) {
        const messages = error.details.map((err) => ({
          field: err.path.join("."),
          message: err.message
        }));
        throw new ApiError(400, "Validation failed", messages);
      }

      req.validatedBody = value;
      next();
    } catch (err) {
      next(err);
    }
  };
};

// Custom validation for common fields
export const validateUsername = (req, res, next) => {
  const { username } = req.body;
  if (!username || username.trim().length === 0) {
    throw new ApiError(400, "Username is required");
  }
  if (username.length < 3) {
    throw new ApiError(400, "Username must be at least 3 characters");
  }
  next();
};

export const validateEmail = (req, res, next) => {
  const { email } = req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    throw new ApiError(400, "Valid email is required");
  }
  next();
};

export const validatePassword = (req, res, next) => {
  const { password } = req.body;
  if (!password || password.length < 6) {
    throw new ApiError(400, "Password must be at least 6 characters");
  }
  next();
};
