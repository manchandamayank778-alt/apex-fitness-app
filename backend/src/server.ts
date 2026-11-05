import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

// Root endpoint
app.get("/", (_req, res) => {
  res.json({
    status: "ok",
    service: "Apex Fitness Backend API",
    version: "1.0.0",
  });
});

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "Apex Fitness Backend API",
    timestamp: new Date().toISOString(),
  });
});

// Root API info
app.get("/api", (_req, res) => {
  res.json({
    message: "Apex Fitness API Engine v1.0",
    endpoints: [
      "/api/auth",
      "/api/user",
      "/api/workouts",
      "/api/diet",
      "/api/activity",
      "/api/progress",
      "/api/coach",
    ],
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Apex Fitness API running on port ${PORT}`);
});

export default app;
