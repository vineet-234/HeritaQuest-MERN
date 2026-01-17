import express from "express";
import { handleGoogleCallback } from "../Controllers/GoogleAuth.controller.js";

const router = express.Router();

router.get("/callback", handleGoogleCallback);

export default router;
