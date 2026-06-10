import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.XAI_API_KEY,
  baseURL: "https://api.x.ai/v1",
});

app.get("/", (req, res) => {
  res.send("Grok Backend Running");
});

app.post("/api/explain-schemes", async (req, res) => {
  try {
    const { userProfile, eligibleSchemes, almostEligibleSchemes } = req.body;

    const response = await client.chat.completions.create({
      model: "grok-4",
      messages: [
        {
          role: "system",
          content:
            "Use ONLY the provided scheme data. Do not add any scheme, eligibility rule, benefit, document, or website from general knowledge.",
        },
        {
          role: "user",
          content: JSON.stringify({
            userProfile,
            eligibleSchemes,
            almostEligibleSchemes,
          }),
        },
      ],
    });

    res.json({
      explanation: response.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Grok API failed",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});