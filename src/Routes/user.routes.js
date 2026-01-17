import express from "express";
import {
  updateUser,
  deleteUser,
  uploadImg,
  deleteImg,
  fetchUserDetail
} from "../Controllers/user.controller.js";

import auth from "../Middlewares/auth.middleware.js";
import upload from "../Middlewares/multer.middleware.js";

const router = express.Router();

router.put("/", auth, updateUser);
router.delete("/", auth, deleteUser);

router.post("/user-img", auth, upload.single("image"), uploadImg);
router.delete("/delete-img", auth, deleteImg);

router.get("/fetchUserDetail", auth, fetchUserDetail);

export default router;
