require('dotenv').config();

const express = require('express');
const movieRoutes = require('./routes/movieRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());

// Movie Routes
app.use('/api', movieRoutes);

// Server starts
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
