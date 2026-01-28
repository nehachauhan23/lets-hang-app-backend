import express from "express";
import crypto from "crypto";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
});

app.post("/events/draft", (req, res) => {
  const event = req.body;

  if (!event.phone) {
    return res.status(400).json({ error: "Phone number required" });
  }

  const draft = {
    ...event,
    updatedAt: Date.now(),
  };
  console.log("Draft saved : ", draft);
  
  res.json({
    success: true,
    event: draft,
  });
});

app.post("/events/publish", (req, res) => {
  const event = req.body;

  const id = crypto.randomUUID();

  const publishedEvent = {
    id,
    ...event,
    publishedAt: Date.now(),
  };

  console.log("Published event:", publishedEvent);

  res.json({
    success: true,
    id,
  });
});

app.listen(4000, () => {
  console.log("Mock backend running on http://localhost:4000");
});
