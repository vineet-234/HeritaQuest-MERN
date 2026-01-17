import express from "express";
import { sendMail } from "../Controllers/email.controller.js";
import auth from "../Middlewares/auth.middleware.js";

const router = express.Router();

router.post("/send", auth, sendMail);

export default router;
