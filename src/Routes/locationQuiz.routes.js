import express from "express";
import {
  getLeaderboard,
  getHistory,
  updateLocationQuizResponse
} from "../Controllers/locationQuiz.controller.js";

import auth from "../Middlewares/auth.middleware.js";

const router = express.Router();

router.get("/getLeaderboard", getLeaderboard);
router.get("/getHistory", auth, getHistory);
router.put("/updateLocationQuizResponse", auth, updateLocationQuizResponse);

export default router;
