-- Run this once against your MySQL server to set up the database:
--   mysql -u root -p < Schema/schema.sql
--
-- IMPORTANT: this must match DB_NAME in your .env file.
-- Your .env currently has DB_NAME=movie, so this creates/uses "movie".
-- If you change DB_NAME in .env, change it here too.

CREATE DATABASE IF NOT EXISTS movie;
USE movie;

-- Step 1: Get user information (registration/auth)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Step 2 & 3: Prepare a like button + store movie interests per user
-- Every time a user clicks "like" on a movie, a row is inserted here.
CREATE TABLE IF NOT EXISTS movie_preferences (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,          -- TMDB movie id
  movie_title VARCHAR(255) NOT NULL,
  genre VARCHAR(150) DEFAULT NULL, -- comma separated genre names, e.g. "Action,Thriller"
  liked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_liked (user_id, liked_at)
);
