import mongoose, { Schema } from "mongoose";

const fbQuizSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    marks: {
      type: Number,
      default: 0
    },

    time: {
      type: Date,
      default: Date.now
    },

    // Many quizzes belong to one user
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    // One quiz has many questions
    questions: [
      {
        type: Schema.Types.ObjectId,
        ref: "FBQuizQuestion"
      }
    ]
  },
  {
    timestamps: true
  }
);

/**
 * Equivalent of:
 * cascade = CascadeType.ALL
 * orphanRemoval = true
 */
fbQuizSchema.pre("findOneAndDelete", async function (next) {
  const quiz = await this.model.findOne(this.getQuery());
  if (quiz && quiz.questions.length > 0) {
    await mongoose.model("FBQuizQuestion").deleteMany({
      _id: { $in: quiz.questions }
    });
  }
  next();
});

export const FBQuiz = mongoose.model("FBQuiz", fbQuizSchema);
