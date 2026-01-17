import mongoose, { Schema } from "mongoose";

const emailRequestSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true
    },
    to: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    subject: {
      type: String,
      required: true,
      trim: true
    },
    body: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

export const EmailRequest = mongoose.model(
  "EmailRequest",
  emailRequestSchema
);
