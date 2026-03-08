require("dotenv").config();
const express = require("express");
const cors = require("cors");
const Anthropic = require("@anthropic-ai/sdk");
const app = express();
const port = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
const mockPropertiesDatabase = [
  { id: 1, title: "Luxury Villa in Banjara Hills", type: "Villa", price: 8500000, area: 3200, bedrooms: 4, bathrooms: 3, location: "Banjara Hills, Hyderabad" },
  { id: 2, title: "Modern Apartment in HITEC City", type: "Apartment", price: 4200000, area: 1450, bedrooms: 3, bathrooms: 2, location: "HITEC City, Hyderabad" },
  { id: 3, title: "Cozy 2BHK in Gachibowli", type: "Apartment", price: 2800000, area: 980, bedrooms: 2, bathrooms: 2, location: "Gachibowli, Hyderabad" },
  { id: 4, title: "Penthouse in Jubilee Hills", type: "Penthouse", price: 15000000, area: 4800, bedrooms: 5, bathrooms: 4, location: "Jubilee Hills, Hyderabad" },
  { id: 5, title: "Independent House in Madhapur", type: "House", price: 6000000, area: 2200, bedrooms: 3, bathrooms: 3, location: "Madhapur, Hyderabad" },
  { id: 6, title: "Sea View Apartment in Bandra", type: "Apartment", price: 35000000, area: 1800, bedrooms: 3, bathrooms: 3, location: "Bandra West, Mumbai" },
  { id: 7, title: "Skyline Penthouse in Worli", type: "Penthouse", price: 50000000, area: 4000, bedrooms: 4, bathrooms: 4, location: "Worli, Mumbai" },
  { id: 8, title: "Premium Flat in Colaba", type: "Apartment", price: 28000000, area: 1500, bedrooms: 2, bathrooms: 2, location: "Colaba, Mumbai" },
  { id: 9, title: "Tech Hub Flat in Whitefield", type: "Apartment", price: 9500000, area: 1600, bedrooms: 3, bathrooms: 2, location: "Whitefield, Bangalore" },
  { id: 10, title: "Villa in Koramangala", type: "Villa", price: 42000000, area: 3800, bedrooms: 4, bathrooms: 4, location: "Koramangala, Bangalore" }
];
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});
app.get("/api/properties", (req, res) => {
  let results = [...mockPropertiesDatabase];
  const { location, maxPrice, type, bhk } = req.query;
  setTimeout(() => {
    if (location) {
      results = results.filter(p => p.location.toLowerCase().includes(location.toLowerCase()));
    }
    if (maxPrice) {
      results = results.filter(p => p.price <= parseInt(maxPrice));
    }
    if (type) {
      results = results.filter(p => p.type.toLowerCase() === type.toLowerCase());
    }
    if (bhk) {
      results = results.filter(p => p.bedrooms === parseInt(bhk));
    }
    res.json({
      success: true,
      totalHits: results.length,
      data: results
    });
  }, 600); 
});
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, systemPrompt } = req.body;
    if (!process.env.ANTHROPIC_API_KEY) {
      return res.status(400).json({ error: "Anthropic API key is not configured on the server." });
    }
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1000,
      system: systemPrompt,
      messages: messages,
    });
    res.json({ content: response.content[0].text });
  } catch (error) {
    console.error("Chat Error:", error);
    res.status(500).json({ error: "Failed to generate AI response." });
  }
});
app.post("/api/estimate", async (req, res) => {
  try {
    const { details } = req.body;
    if (!process.env.ANTHROPIC_API_KEY) {
      return res.status(400).json({ error: "Anthropic API key is not configured on the server." });
    }
    const prompt = `As a real estate valuation expert in India, estimate the property value and provide analysis for:
Location: ${details.location}
Type: ${details.type}
Area: ${details.area} sqft
Bedrooms: ${details.bedrooms}
Age: ${details.age} years
Amenities: ${details.amenities}
Respond ONLY in this JSON format (no markdown, no extra text):
{"estimatedPrice": 5500000, "priceRange": {"min": 5000000, "max": 6000000}, "pricePerSqft": 3793, "marketTrend": "Appreciating at 8% yearly", "verdict": "Good investment due to proximity to IT corridor", "tips": ["Negotiate 5-8% below asking", "Check water supply and legal clearances"]}`;
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 800,
      messages: [{ role: "user", content: prompt }],
    });
    res.json({ content: response.content[0].text });
  } catch (error) {
    console.error("Estimator Error:", error);
    res.status(500).json({ error: "Failed to estimate property price." });
  }
});
app.post("/api/payment/manual", (req, res) => {
  const { propertyId, amount, transactionId, buyerId } = req.body;
  if (!transactionId || transactionId.length < 5) {
    return res.status(400).json({ success: false, message: "Invalid transaction ID." });
  }
  setTimeout(() => {
    res.json({
      success: true,
      message: "Manual payment verified successfully.",
      receipt: `REC-${Math.floor(Math.random() * 1000000)}`,
      timestamp: new Date().toISOString()
    });
  }, 1500);
});
app.listen(port, () => {
  console.log(`Backend server running on port ${port}`);
});
