
import mongoose, {isValidObjectId} from "mongoose"
import {ApiError} from "../Utils/ApiError.js"
import {ApiResponse} from "../Utils/ApiResponse.js"
import {asyncHandler} from "../Utils/asyncHandler.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../Models/user.model.js";

/**
 * GET /public/Health-check
 */
export const healthCheck = asyncHandler(async (req, res) => {
  return res.sendOK(
    { message: "App is working fine" },
    "Health check passed"
  );
});

/**
 * POST /public/Signup
 */
export const signup = asyncHandler(async (req, res) => {
  const { username, email, password, name } = req.body;

  if (!username || !email || !password || !name) {
    throw new ApiError(400, "All fields are required");
  }

  const userByUsername = await User.findOne({ username });
  if (userByUsername) {
    throw new ApiError(409, "User already exists with this username");
  }

  const userByEmail = await User.findOne({ email });
  if (userByEmail) {
    throw new ApiError(409, "User already exists with this email");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    username,
    email,
    name,
    password: hashedPassword
  });

  return res.sendCreated(
    { userId: newUser._id, username: newUser.username, email: newUser.email },
    "User registered successfully"
  );
});

/**
 * POST /public/login
 */
export const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    throw new ApiError(400, "Username and password are required");
  }

  const user = await User.findOne({ username });
  if (!user) {
    throw new ApiError(401, "Invalid username or password");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new ApiError(401, "Invalid username or password");
  }

  const token = jwt.sign(
    {
      _id: user._id,
      username: user.username
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY
    }
  );

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict"
  };

  return res
    .status(200)
    .cookie("accessToken", token, options)
    .sendOK(
      { token, user: { username: user.username, email: user.email } },
      "Login successful"
    );
});

/**
 * PUT /public/change-pass
 */
export const changePassword = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const userInDb = await User.findOne({ email });
  if (!userInDb) {
    throw new ApiError(404, "User not found");
  }

  userInDb.password = await bcrypt.hash(password, 10);
  await userInDb.save();

  return res.sendOK(
    { email: userInDb.email },
    "Password updated successfully"
  );
});

/**
 * POST /public/findUser
 */
export const findUser = asyncHandler(async (req, res) => {
  const { identifier } = req.body;

  if (!identifier) {
    throw new ApiError(400, "Username or email is required");
  }

  let user = await User.findOne({ username: identifier });
  if (!user) {
    user = await User.findOne({ email: identifier });
  }

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return res.sendOK(
    {
      name: user.name,
      email: user.email,
      username: user.username,
      userImageUrl: user.userImageUrl
    },
    "User found successfully"
  );
});
