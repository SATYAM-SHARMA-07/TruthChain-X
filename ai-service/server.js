import cors from "cors";
import express from "express";

const app = express();
app.use(cors());
app.use(express.json());

// ASSUMPTION: this deterministic placeholder lets the UI exercise an oracle-shaped
// interface locally. Replace only this function when a trained model is available.
function mockConfidenceScore(newsHash) {
  const compact = String(newsHash || "").replace(/^0x/, "");
  const seed = Number.parseInt(compact.slice(-4) || "50", 16);
  return 45 + (seed % 51); // mock score in the 45-95 range, never a real AI decision
}

app.post("/api/ai-confidence", (req, res) => {
  const { newsHash } = req.body || {};
  if (!newsHash || typeof newsHash !== "string") {
    return res.status(400).json({ error: "newsHash is required" });
  }
  res.json({ newsHash, confidenceScore: mockConfidenceScore(newsHash), provider: "mock-local-stub" });
});

app.listen(process.env.PORT || 8787, () => {
  console.log(`Mock AI confidence service listening on http://localhost:${process.env.PORT || 8787}`);
});
