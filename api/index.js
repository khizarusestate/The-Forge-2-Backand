import "dotenv/config";
import express from "express";
import cors from "cors";
import contact from "../routes/contact.js";
import packageRouter from "../routes/package.js";

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://the-forge2.vercel.app",
  process.env.FRONTEND_ORIGIN,
].filter(Boolean);

app.use(express.json());

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  }
  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  next();
});

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

app.get("/", (_req, res) => {
  res.status(200).json({ ok: true, message: "The Forge backend is running." });
});

app.use("/api", contact);
app.use("/api", packageRouter);

export default app;

// Local run only. Vercel serverless me listen nahi chalta.
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}
