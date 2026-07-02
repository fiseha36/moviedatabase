const express = require("express");
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// POST /api/preferences/like
// Called when the user clicks the "like" button on a movie card.
// Body: { movieId, movieTitle, genre }  genre can be "Action,Thriller"
router.post("/like", authMiddleware, async (req, res) => {
  try {
    const userId = req.userId;
    const { movieId, movieTitle, genre } = req.body;

    if (!movieId || !movieTitle) {
      return res.status(400).json({ message: "movieId and movieTitle are required" });
    }

    await pool.query(
      "INSERT INTO movie_preferences (user_id, movie_id, movie_title, genre) VALUES (?, ?, ?, ?)",
      [userId, movieId, movieTitle, genre || null]
    );

    res.status(201).json({ message: "Preference saved" });
  } catch (error) {
    console.error("Like error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// GET /api/preferences/recent
// Returns the user's most recently liked movies (used internally by the AI route too)
router.get("/recent", authMiddleware, async (req, res) => {
  try {
    const userId = req.userId;
    const [rows] = await pool.query(
      `SELECT movie_id, movie_title, genre, liked_at
       FROM movie_preferences
       WHERE user_id = ?
       ORDER BY liked_at DESC
       LIMIT 5`,
      [userId]
    );
    res.status(200).json({ preferences: rows });
  } catch (error) {
    console.error("Fetch preferences error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
