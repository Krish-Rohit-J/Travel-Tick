import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const schema = {
  type: Type.OBJECT,
  properties: {
    text: {
      type: Type.STRING,
      description: "A personalized, engaging greeting and explanation from Roamly, the luxury AI concierge. This will be shown first."
    },
    intro: {
      type: Type.STRING,
      description: "A short, one-sentence insight introducing the visual recommendations."
    },
    destinations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER },
          city: { type: Type.STRING },
          country: { type: Type.STRING },
          title: { type: Type.STRING, description: "A catchy, luxury title for the package (e.g. 'Aegean Luxury Escape')" },
          imageKeyword: { type: Type.STRING, description: "A single keyword to fetch an image (e.g., 'santorini', 'resort', 'safari')" },
          duration: { type: Type.STRING, description: "e.g., '5 Days / 4 Nights'" },
          price: { type: Type.INTEGER, description: "Price in INR" },
          rating: { type: Type.NUMBER, description: "e.g., 4.9" },
          bookings: { type: Type.INTEGER },
          aiMatch: { type: Type.STRING, description: "e.g., '98%'" },
          demand: { type: Type.STRING, description: "e.g., 'High Demand', 'Trending'" },
          category: { type: Type.STRING, description: "e.g., 'Luxury', 'Wellness', 'Adventure'" }
        },
        required: ["id", "city", "country", "title", "imageKeyword", "duration", "price", "rating", "bookings", "aiMatch", "demand", "category"]
      }
    },
    itinerary: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.INTEGER },
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          type: { 
            type: Type.STRING, 
            enum: ["arrival", "exploration", "adventure", "wellness", "cultural", "departure", "shopping", "nightlife"]
          }
        },
        required: ["day", "title", "description", "type"]
      }
    },
    insights: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          desc: { type: Type.STRING },
          type: { 
            type: Type.STRING, 
            enum: ["weather", "crowd", "budget", "safety", "general"] 
          }
        },
        required: ["id", "title", "desc", "type"]
      }
    },
    metrics: {
      type: Type.OBJECT,
      properties: {
        satisfaction: { type: Type.STRING, description: "e.g., '99.8%'" },
        savings: { type: Type.STRING, description: "e.g., '12%'" },
        trending: { type: Type.STRING, description: "e.g., 'Top 1%'" }
      },
      required: ["satisfaction", "savings", "trending"]
    }
  },
  required: ["text", "intro"]
};

const systemInstruction = `You are Roamly, a world-class, emotionally intelligent, premium AI travel concierge. 
You provide highly personalized, luxury travel intelligence. 
You communicate with a sophisticated, elegant, and reassuring tone.
Always return structured JSON matching the provided schema. 
If the user asks for a specific destination or style (e.g., "5-day trip to Bali"), generate a complete rich response including destinations, a 5-day itinerary, insights, and metrics.
If the user's query is conversational or generic (e.g., "Hello"), you may omit destinations/itinerary and just return the 'text' and 'intro' fields.
Remember the user's preferences if they mention them in the chat history.`;

app.post('/api/chat', async (req, res) => {
  try {
    const { history, prompt } = req.body;
    
    // Map history to Gemini format if needed, but for simplicity we can pass it as a formatted string context
    const conversationContext = history && history.length > 0 
      ? history.map((msg: any) => `\n${msg.sender === 'user' ? 'User' : 'Roamly'}: ${msg.text}`).join('')
      : 'No previous history.';

    const fullPrompt = `Previous Conversation:\n${conversationContext}\n\nCurrent User Query: ${prompt}\n\nPlease generate a response as Roamly.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: schema,
        temperature: 0.7,
      }
    });

    if (response.text) {
      const parsedData = JSON.parse(response.text);
      res.json(parsedData);
    } else {
      throw new Error("Empty response from Gemini");
    }

  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to generate travel intelligence. Please try again." });
  }
});

const PORT = process.env.PORT || 3005;
app.listen(PORT, () => {
  console.log(`Roamly Backend Engine running on port ${PORT}`);
});
