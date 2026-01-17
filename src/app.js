import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import errorHandler from "./Middlewares/errorHandler.middleware.js";
import responseFormatter from "./Middlewares/responseFormatter.middleware.js";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
  })
);

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

// Response formatter middleware (before routes)
app.use(responseFormatter);

// ================= ROUTES =================

// existing
import userRouter from "./Routes/user.routes.js";

// new routes
import aiRoutes from "./Routes/ai.routes.js";
import emailRoutes from "./Routes/email.routes.js";
import publicRoutes from "./Routes/public.routes.js";
import locationQuizRoutes from "./Routes/locationQuiz.routes.js";
import fbQuizRoutes from "./Routes/Fbquiz.routes.js";
import googleAuthRoutes from "./Routes/GoogleAuth.routes.js";

// ================= ROUTE MAPPING =================

app.use("/api/v1/users", userRouter);
app.use("/api/v1/ai", aiRoutes);
app.use("/api/v1/email", emailRoutes);
app.use("/api/v1/public", publicRoutes);
app.use("/api/v1/LocationQuiz", locationQuizRoutes);
app.use("/api/v1/FB-quiz", fbQuizRoutes);
app.use("/api/v1/auth/google", googleAuthRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    statusCode: 404,
    message: "Route not found"
  });
});

// Error handling middleware (MUST be last)
app.use(errorHandler);

// =================================================

export { app };
