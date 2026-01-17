import axios from "axios";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import mongoose, {isValidObjectId} from "mongoose"
import {ApiError} from "../Utils/ApiError.js"
import {ApiResponse} from "../Utils/ApiResponse.js"
import {asyncHandler} from "../Utils/asyncHandler.js"
import { User } from "../Models/user.model.js";

export const handleGoogleCallback = asyncHandler(async (req, res) => {
  const { code } = req.query;

  if (!code) {
    throw new ApiError(400, "Authorization code is required");
  }

  // 1️⃣ Exchange code for token
  const tokenResponse = await axios.post(
    "https://oauth2.googleapis.com/token",
    new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      redirect_uri:
        process.env.BACKEND_URL + "/api/v1/auth/google/callback",
      grant_type: "authorization_code"
    }).toString(),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      }
    }
  );

  if (!tokenResponse.data.id_token) {
    throw new ApiError(401, "Failed to get ID token from Google");
  }

  const idToken = tokenResponse.data.id_token;

  // 2️⃣ Verify token & fetch user info
  const userInfoResponse = await axios.get(
    `https://oauth2.googleapis.com/tokeninfo?id_token=${idToken}`
  );

  const userInfo = userInfoResponse.data;
  const email = userInfo.email;

  if (!email) {
    throw new ApiError(401, "Failed to get email from Google");
  }

  // 3️⃣ Check user in DB or create new one
  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({
      email,
      username: email.split("@")[0],
      name: userInfo.name || email,
      password: await bcrypt.hash(
        crypto.randomUUID(),
        10
      )
    });
  }

  // 4️⃣ Generate JWT (Spring JwtUtils replacement)
  const jwtToken = jwt.sign(
    { _id: user._id, username: user.username },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
  );

  // 5️⃣ Redirect to frontend with token
  const redirectUrl =
    process.env.FRONTEND_REDIRECT_URL + jwtToken;

  return res.redirect(302, redirectUrl);
});
