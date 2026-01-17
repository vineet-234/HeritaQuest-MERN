import { ApiResponse } from "../Utils/ApiResponse.js";

// Response formatting middleware
const responseFormatter = (req, res, next) => {
  // Override res.sendSuccess method
  res.sendSuccess = (statusCode, data, message = "Success") => {
    const response = new ApiResponse(statusCode, data, message);
    return res.status(statusCode).json(response);
  };

  // Override res.sendCreated method
  res.sendCreated = (data, message = "Created successfully") => {
    const response = new ApiResponse(201, data, message);
    return res.status(201).json(response);
  };

  // Override res.sendOK method
  res.sendOK = (data, message = "Success") => {
    const response = new ApiResponse(200, data, message);
    return res.status(200).json(response);
  };

  // Override res.sendNoContent method
  res.sendNoContent = (message = "No content") => {
    return res.status(204).json({
      success: true,
      statusCode: 204,
      message
    });
  };

  next();
};

export default responseFormatter;
