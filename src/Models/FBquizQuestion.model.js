import mongoose, { Schema } from "mongoose";

const fbQuizQuestionSchema = new Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true
    },

    correctAns: {
      type: String,
      required: true,
      trim: true
    },

    hint: {
      type: String,
      trim: true
    },

    user_response: {
      type: String,
      trim: true
    },

    // Many questions belong to one quiz
    quiz: {
      type: Schema.Types.ObjectId,
      ref: "FBQuiz",
      required: true,
      index: true
    }
  },
  {
    timestamps: true
  }
);

export const FBQuizQuestion = mongoose.model(
  "FBQuizQuestion",
  fbQuizQuestionSchema
);
