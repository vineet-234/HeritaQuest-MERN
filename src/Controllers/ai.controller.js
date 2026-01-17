import { asyncHandler } from "../Utils/asyncHandler.js";
import { ApiError } from "../Utils/ApiError.js";

export const generateLocationQuiz = asyncHandler(async (req, res) => {
  const username = req.user?.username;
  const { question } = req.body;

  if (!username) {
    throw new ApiError(401, "User not authenticated");
  }

  if (!question) {
    throw new ApiError(400, "Question is required");
  }

  // 🔹 Inline AI logic (no service layer)
  // Replace this with real AI implementation later
  const aiResponse = {
    question,
    generatedBy: username,
    type: "LOCATION_QUIZ"
  };

  return res.sendOK(aiResponse, "Location quiz generated successfully");
});

export const generateFBQuiz = asyncHandler(async (req, res) => {
  const username = req.user?.username;
  const { question } = req.body;

  if (!username) {
    throw new ApiError(401, "User not authenticated");
  }

  if (!question) {
    throw new ApiError(400, "Question is required");
  }

  // 🔹 Inline AI logic (no service layer)
  const aiResponse = {
    question,
    generatedBy: username,
    type: "FILL_BLANK_QUIZ"
  };

  return res.sendOK(aiResponse, "Fill blank quiz generated successfully");
});
