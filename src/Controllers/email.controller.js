import nodemailer from "nodemailer";
import { asyncHandler } from "../Utils/asyncHandler.js";
import { ApiError } from "../Utils/ApiError.js";

export const sendMail = asyncHandler(async (req, res) => {
  const { to, subject, body } = req.body;

  if (!to || !subject || !body) {
    throw new ApiError(400, "to, subject, and body are required");
  }

  // Inline email logic (no service layer)
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    text: body
  });

  return res.sendOK(
    { recipient: to },
    "Email sent successfully"
  );
});
