import express from "express";
import {
  generateLocationQuiz,
  generateFBQuiz
} from "../Controllers/ai.controller.js";
import auth from "../Middlewares/auth.middleware.js";

const router = express.Router();

router.post("/generateLocationQuiz", auth, generateLocationQuiz);
router.post("/generate-fill-Quiz", auth, generateFBQuiz);

export default router;
