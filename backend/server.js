const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: "📡 Live Shopping Backend Running!", 
    status: "success",
    endpoints: ["/api/products", "/api/live", "/api/chat"]
  });
});

// Mock products endpoint
app.get('/api/products', (req, res) => {
  res.json({
    success: true,
    products: [],
    message: "Connect to Firebase to load real products."
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(\`✅ Backend running on http://localhost:\${PORT}\`);
});
