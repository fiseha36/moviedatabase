const express = require("express");
const axios = require("axios");
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");
require("dotenv").config();

const router = express.Router();

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.0-flash";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`;

// GET /api/recommendations
// Step 3 (read back): pull the user's top 5 recently liked movies
// Step 4: ask Gemini for similar suggestions
// Step 5: search TMDB for each suggested title
// Step 6: return the final movie list for the frontend's display component
router.get("/recommendations", authMiddleware, async (req, res) => {
  try {
    const userId = req.userId;

    // ---- Step 3: read stored preferences ----
    const [preferences] = await pool.query(
      `SELECT movie_title, genre
       FROM movie_preferences
       WHERE user_id = ?
       ORDER BY liked_at DESC
       LIMIT 5`,
      [userId]
    );

    if (preferences.length === 0) {
      return res.status(200).json({
        message: "No liked movies yet, like a few movies to get recommendations",
        movies: [],
      });
    }

    const movieTitles = preferences.map((p) => p.movie_title).join(", ");

    // ---- Step 4: AI integration ----
    const prompt = `
The user recently liked these movies: ${movieTitles}.

Recommend 5 similar movies they would enjoy.

Requirements:
- Suggest real, existing movie titles only.
- Avoid unreleased or fictional titles.
- Use the exact commonly known title (as it would appear on TMDB).
- Do not include the movies they already liked.
- Do not include any explanation or extra text.
- Return only a JSON array of 5 movie title strings.

Example:
["Inception", "The Prestige", "Interstellar", "Memento", "Tenet"]
`;

    const geminiResponse = await axios.post(GEMINI_URL, {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.7,
        maxOutputTokens: 500,
      },
    });

    const rawText =
      geminiResponse.data?.candidates?.[0]?.content?.parts?.[0]?.text || "[]";

    // Gemini sometimes wraps JSON in markdown fences - strip those just in case
    const cleanedText = rawText.replace(/```json/g, "").replace(/```/g, "").trim();

    let suggestedTitles = [];
    try {
      suggestedTitles = JSON.parse(cleanedText);
    } catch (err) {
      console.error("Failed to parse Gemini response:", rawText);
      return res.status(502).json({ message: "AI response could not be parsed", movies: [] });
    }

    if (!Array.isArray(suggestedTitles) || suggestedTitles.length === 0) {
      return res.status(200).json({ message: "No suggestions available", movies: [] });
    }

    // ---- Step 5: contact TMDB for each suggested title ----
    const tmdbSearches = suggestedTitles.map((title) =>
      axios.get("https://api.themoviedb.org/3/search/movie", {
        params: {
          api_key: process.env.TMDB_API_KEY,
          query: title,
        },
      })
    );

    const tmdbResponses = await Promise.all(tmdbSearches);

    // Flatten, take the top match per title, and de-duplicate by movie id
    let allMovies = [];
    tmdbResponses.forEach((response) => {
      const topMatch = response.data.results?.[0];
      if (topMatch) allMovies.push(topMatch);
    });

    const uniqueMovieIds = new Set();
    const uniqueMovies = [];
    allMovies.forEach((movie) => {
      if (movie && !uniqueMovieIds.has(movie.id)) {
        uniqueMovieIds.add(movie.id);
        uniqueMovies.push(movie);
      }
    });

    // ---- Step 6: send to frontend for rendering ----
    res.status(200).json({
      message: "Recommendations generated successfully",
      movies: uniqueMovies,
    });
  } catch (error) {
    console.error("Recommendation error:", error?.response?.data || error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
