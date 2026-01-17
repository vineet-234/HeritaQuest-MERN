import express from "express";
import {
  healthCheck,
  signup,
  login,
  changePassword,
  findUser
} from "../Controllers/public.contoller.js";
import { validateUsername, validateEmail, validatePassword } from "../Middlewares/validation.middleware.js";

const router = express.Router();

router.get("/Health-check", healthCheck);
router.post("/Signup", validateUsername, validateEmail, validatePassword, signup);
router.post("/login", validateUsername, validatePassword, login);
router.put("/change-pass", validateEmail, validatePassword, changePassword);
router.post("/findUser", findUser);

export default router;
