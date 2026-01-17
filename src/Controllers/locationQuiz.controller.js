
import mongoose, {isValidObjectId} from "mongoose"
import {ApiError} from "../Utils/ApiError.js"
import {ApiResponse} from "../Utils/ApiResponse.js"
import {asyncHandler} from "../Utils/asyncHandler.js"
import { LocationQuiz } from "../Models/locationQuiz.model.js";
import { User } from "../Models/user.model.js";

/**
 * GET /LocationQuiz/getLeaderboard
 */
export const getLeaderboard = asyncHandler(async (req, res) => {
  const leaderboard = await LocationQuiz.find()
    .populate("user", "username userImageUrl")
    .sort({ marks: -1 })
    .limit(10);

  return res.sendOK(leaderboard, "Leaderboard fetched successfully");
});

/**
 * GET /LocationQuiz/getHistory
 */
export const getHistory = asyncHandler(async (req, res) => {
  const username = req.user?.username;

  if (!username) {
    throw new ApiError(401, "User not authenticated");
  }

  const user = await User.findOne({ username });
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const history = await LocationQuiz.find({ user: user._id })
    .sort({ createdAt: -1 });

  return res.sendOK(history, "History fetched successfully");
});

/**
 * PUT /LocationQuiz/updateLocationQuizResponse
 */
export const updateLocationQuizResponse = asyncHandler(async (req, res) => {
  const username = req.user?.username;
  const { id, marks, response } = req.body;

  if (!username) {
    throw new ApiError(401, "User not authenticated");
  }

  if (!id || marks === undefined) {
    throw new ApiError(400, "id and marks are required");
  }

  const user = await User.findOne({ username });
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const quiz = await LocationQuiz.findOne({
    _id: id,
    user: user._id
  });

  if (!quiz) {
    throw new ApiError(404, "Quiz not found");
  }

  quiz.marks = marks;
  await quiz.save();

  return res.sendOK(
    {
      id: quiz._id,
      marks: quiz.marks,
      response
    },
    "Quiz response updated successfully"
  );
});
