const express = require('express');
const router = express.Router();

const {
  searchMovies,
  getMovieDetails
} = require('../controllers/movieController');

// Search by the title of movies
router.get('/search', searchMovies);

// Get movie details by IMDb ID
router.get('/movies/:id', getMovieDetails);

module.exports = router;
