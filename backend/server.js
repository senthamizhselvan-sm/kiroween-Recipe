import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import generateRouter from './api/generate.js';
import nutritionRouter from './api/nutrition.js';
import mintRouter from './api/mint.js';
import pantryRouter from './api/pantry.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/generate', generateRouter);
app.use('/api/nutrition', nutritionRouter);
app.use('/api/mint', mintRouter);
app.use('/api/pantry', pantryRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Crypto-Recipe Lab API is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🧪 Crypto-Recipe Lab API ready`);
  
  // Debug: Check API keys
  if (process.env.GROQ_API_KEY) {
    console.log(`✅ Groq API key detected (${process.env.GROQ_API_KEY.substring(0, 10)}...)`);
  } else if (process.env.OPENAI_API_KEY) {
    console.log(`✅ OpenAI API key detected`);
  } else {
    console.log(`⚠️  No API key configured - using mock mode`);
  }
});
