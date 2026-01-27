import express from "express";
import cors from "cors";
import { store } from "./store.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/events/draft", (req, res) => {
  const event = req.body;

  if (!event.phone) {
    return res.status(400).json({ error: "Phone number required" });
  }

  store.drafts[event.phone] = {
    ...event,
    updatedAt: Date.now(),
  };

  res.json({ success: true, event: store.drafts[event.phone] });
});


app.post("/events/publish", (req, res) => {
  const event = req.body;

  const id = crypto.randomUUID();
  store.published[id] = {
    id,
    ...event,
    publishedAt: Date.now(),
  };

  res.json({ success: true, id });
});

app.listen(4000, () => {
  console.log("Mock backend running on http://localhost:4000");
});
