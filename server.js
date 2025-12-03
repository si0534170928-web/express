// server.js
require('dotenv').config();
const express = require('express');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 3000;

// הכנס את ה-API Key שלך ב-.env כ-RENDER_API_KEY
const RENDER_API_KEY = process.env.RENDER_API_KEY;

app.get('/services', async (req, res) => {
  try {
    const response = await axios.get('https://api.render.com/v1/services', {
      headers: {
        Authorization: `Bearer ${RENDER_API_KEY}`,
      },
    });
    // מחזיר JSON עם כל השירותים בחשבון Render
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
