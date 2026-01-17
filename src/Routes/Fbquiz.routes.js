import express from "express";
import {
  getLeaderboard,
  getHistory,
  updateFbQuizResponse
} from "../Controllers/FbQuiz.controller.js";

import auth from "../Middlewares/auth.middleware.js";

const router = express.Router();

router.get("/getLeaderboard", getLeaderboard);
router.get("/getHistory", auth, getHistory);
router.put("/updateFbQuizResponse", auth, updateFbQuizResponse);

export default router;
