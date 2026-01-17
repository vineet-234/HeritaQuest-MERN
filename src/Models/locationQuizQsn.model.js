import mongoose, { Schema } from "mongoose";

const locationQuizQuestionSchema = new Schema(
  {
    question_text: {
      type: String,
      required: true,
      trim: true
    },

    correct_answer: {
      type: String,
      required: true,
      trim: true
    },

    user_response: {
      type: String,
      trim: true
    },

    // @ElementCollection List<String>
    options: {
      type: [String],
      default: []
    },

    // Many questions belong to one LocationQuiz
    quiz: {
      type: Schema.Types.ObjectId,
      ref: "LocationQuiz",
      required: true,
      index: true
    }
  },
  {
    timestamps: true
  }
);

export const LocationQuizQuestion = mongoose.model(
  "LocationQuizQuestion",
  locationQuizQuestionSchema
);
