import "dotenv/config";
import cors from "cors";
import express from "express";
import chatRouter from "./routes/chat.js";
import { connectDB } from "./services/dbService.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Trust proxy for reverse proxies (Vercel, Render, Nginx, Cloudflare)
app.set("trust proxy", 1);

// Security and CORS configuration
const envOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const allowedOrigins = Array.from(
  new Set([
    "http://localhost:5173",
    "http://localhost:4173",
    "http://localhost:3000",
    "https://sumit-aiportfolio.vercel.app",
    "https://sumit-portfolio-server.vercel.app",
    "https://portfolio-chi-woad-64.vercel.app",
    ...envOrigins,
  ])
);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    const corsError = new Error("Origin not allowed by CORS policy.");
    corsError.statusCode = 403;
    return callback(corsError);
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

// Payload size limit to prevent abuse
app.use(express.json({ limit: "50kb" }));

// Root Status Endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    status: "active",
    service: "Sumit's Portfolio AI Assistant Backend",
    health: "/api/health",
    chat: "/api/chat",
  });
});

// Health Check Endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    service: "Sumit's Portfolio AI Assistant Backend",
  });
});

// Ensure MongoDB connection on serverless cold starts before API handlers
app.use("/api", async (_req, _res, next) => {
  await connectDB();
  next();
});

// Chat API Route
app.use("/api", chatRouter);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found." });
});

// Safe Global Error Handler
app.use((err, req, res, _next) => {
  const statusCode = err.statusCode || 500;
  if (statusCode >= 500) {
    console.error("[Server Error]", err.message);
  }
  res.status(statusCode).json({
    error: statusCode === 403 ? err.message : "Internal server error occurred.",
  });
});

// Initialize database and start server (when run outside test/serverless)
async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`[Portfolio AI Server] Running on http://localhost:${PORT}`);
    console.log(`[Portfolio AI Server] Health check available at http://localhost:${PORT}/api/health`);
  });
}

if (process.env.NODE_ENV !== "test" && !process.env.VERCEL) {
  startServer();
}

export default app;
