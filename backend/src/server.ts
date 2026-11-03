import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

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

app.listen(PORT, () => {
  console.log(`🚀 Apex Fitness API running at http://localhost:${PORT}`);
});

export default app;
