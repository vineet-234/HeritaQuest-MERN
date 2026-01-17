/**
 * Equivalent of Spring UserController
 * Base path: /user
 */
import { asyncHandler } from "../Utils/asyncHandler.js";
import { ApiError } from "../Utils/ApiError.js";
import { ApiResponse } from "../Utils/ApiResponse.js";
import { User } from "../Models/user.model.js";
import { uploadOnCloudinary } from "../Utils/cloudinary.js";
import jwt from "jsonwebtoken"
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import cloudinary from "cloudinary";
import fs from "fs";

/**
 * PUT /user
 * Update user details
 */
export const updateUser = asyncHandler(async (req, res) => {
  const username = req.user?.username;
  const updates = req.body;

  if (!username) {
    throw new ApiError(401, "User not authenticated");
  }

  const userInDb = await User.findOne({ username });
  if (!userInDb) {
    throw new ApiError(404, "User not found");
  }

  // Update allowed fields
  if (updates.name) userInDb.name = updates.name;
  if (updates.email) userInDb.email = updates.email;

  if (updates.password) {
    userInDb.password = await bcrypt.hash(updates.password, 10);
  }

  await userInDb.save();

  return res.sendOK(
    { username: userInDb.username, email: userInDb.email, name: userInDb.name },
    "User updated successfully"
  );
});

/**
 * DELETE /user
 * Delete user
 */
export const deleteUser = asyncHandler(async (req, res) => {
  const username = req.user?.username;

  if (!username) {
    throw new ApiError(401, "User not authenticated");
  }

  const userInDb = await User.findOne({ username });
  if (!userInDb) {
    throw new ApiError(404, "User not found");
  }

  await User.findByIdAndDelete(userInDb._id);

  return res.sendNoContent("User deleted successfully");
});

/**
 * POST /user/user-img
 * Upload user image
 */
export const uploadImg = asyncHandler(async (req, res) => {
  const username = req.user?.username;
  
  if (!username) {
    throw new ApiError(401, "User not authenticated");
  }

  const userInDb = await User.findOne({ username });
  if (!userInDb) {
    throw new ApiError(404, "User not found");
  }

  if (!req.file) {
    throw new ApiError(400, "No file uploaded");
  }

  if (!req.file.mimetype.startsWith("image/")) {
    fs.unlinkSync(req.file.path);
    throw new ApiError(400, "File must be an image");
  }

  const uploadResult = await cloudinary.uploader.upload(req.file.path, {
    folder: "users"
  });

  // remove temp file
  fs.unlinkSync(req.file.path);

  userInDb.userImageUrl = uploadResult.secure_url;
  userInDb.public_id = uploadResult.public_id;

  await userInDb.save();

  return res.sendOK(
    { imageUrl: uploadResult.secure_url },
    "Image uploaded successfully"
  );
});

/**
 * DELETE /user/delete-img
 * Delete user image
 */
export const deleteImg = asyncHandler(async (req, res) => {
  const username = req.user?.username;

  if (!username) {
    throw new ApiError(401, "User not authenticated");
  }

  const userInDb = await User.findOne({ username });
  if (!userInDb) {
    throw new ApiError(404, "User not found");
  }

  if (userInDb.public_id) {
    await cloudinary.uploader.destroy(userInDb.public_id);
    userInDb.userImageUrl = null;
    userInDb.public_id = null;
    await userInDb.save();
  }

  return res.sendOK({ message: "Image deleted" }, "Image deleted successfully");
});

/**
 * GET /user/fetchUserDetail
 * Fetch logged-in user details
 */
export const fetchUserDetail = asyncHandler(async (req, res) => {
  const username = req.user?.username;

  if (!username) {
    throw new ApiError(401, "User not authenticated");
  }

  const userInDb = await User.findOne({ username }).select("-password");
  if (!userInDb) {
    throw new ApiError(404, "User not found");
  }

  return res.sendOK(userInDb, "User details fetched successfully");
});
