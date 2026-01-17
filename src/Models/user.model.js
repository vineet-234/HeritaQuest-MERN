import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    userImageUrl: {
      type: String,
      trim: true
    },

    public_id: {
      type: String,
      trim: true
    },

    // One user → many LocationQuizzes
    quizzes: [
      {
        type: Schema.Types.ObjectId,
        ref: "LocationQuiz"
      }
    ],

    // One user → many FBQuizzes
    fbQuiz: [
      {
        type: Schema.Types.ObjectId,
        ref: "FBQuiz"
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
userSchema.pre("findOneAndDelete", async function (next) {
  const user = await this.model.findOne(this.getQuery());

  if (user) {
    await mongoose.model("LocationQuiz").deleteMany({
      _id: { $in: user.quizzes }
    });

    await mongoose.model("FBQuiz").deleteMany({
      _id: { $in: user.fbQuiz }
    });
  }

  next();
});

export const User = mongoose.model("User", userSchema);
