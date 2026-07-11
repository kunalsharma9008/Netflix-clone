-- Netflix Database Schema
-- Create database
CREATE DATABASE IF NOT EXISTS netflix_db;
USE netflix_db;

-- Movies Table
CREATE TABLE IF NOT EXISTS movies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    release_year INT,
    rating DECIMAL(3, 1),
    poster_url VARCHAR(500),
    duration INT COMMENT 'Duration in minutes',
    genre VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_title (title),
    INDEX idx_release_year (release_year),
    INDEX idx_rating (rating)
);

-- TV Shows Table
CREATE TABLE IF NOT EXISTS tv_shows (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    release_year INT,
    rating DECIMAL(3, 1),
    poster_url VARCHAR(500),
    seasons INT,
    episodes INT,
    genre VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_title (title),
    INDEX idx_release_year (release_year),
    INDEX idx_rating (rating)
);

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    profile_picture VARCHAR(500),
    subscription_plan VARCHAR(50) DEFAULT 'free' COMMENT 'free, basic, standard, premium',
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_subscription (subscription_plan)
);

-- Watchlist Table
CREATE TABLE IF NOT EXISTS watchlist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    movie_id INT,
    tv_show_id INT,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    FOREIGN KEY (tv_show_id) REFERENCES tv_shows(id) ON DELETE CASCADE,
    INDEX idx_user (user_id)
);

-- Watch History Table
CREATE TABLE IF NOT EXISTS watch_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    movie_id INT,
    tv_show_id INT,
    watched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    progress_minutes INT DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    FOREIGN KEY (tv_show_id) REFERENCES tv_shows(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_watched_at (watched_at)
);

-- Reviews Table
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    movie_id INT,
    tv_show_id INT,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    review_text TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    FOREIGN KEY (tv_show_id) REFERENCES tv_shows(id) ON DELETE CASCADE,
    INDEX idx_user (user_id)
);

-- Sample Data
INSERT INTO movies (title, description, release_year, rating, genre) VALUES
('The Shawshank Redemption', 'Two imprisoned men bond over a number of years...', 1994, 9.3, 'Drama'),
('The Dark Knight', 'When the menace known as the Joker emerges...', 2008, 9.0, 'Action'),
('Inception', 'A thief who specializes in corporate espionage...', 2010, 8.8, 'Sci-Fi'),
('Pulp Fiction', 'The lives of two mob hitmen, a boxer, a gangster\'s wife...', 1994, 8.9, 'Crime'),
('Forrest Gump', 'The presidencies of Kennedy and Johnson unfold...', 1994, 8.8, 'Drama');

INSERT INTO tv_shows (title, description, release_year, rating, seasons, episodes, genre) VALUES
('Stranger Things', 'When a young boy disappears, his friends discover...', 2016, 8.7, 4, 42, 'Sci-Fi'),
('Breaking Bad', 'A high school chemistry teacher turns to cooking meth...', 2008, 9.5, 5, 62, 'Crime'),
('The Office', 'A mockumentary on a group of typical office workers...', 2005, 9.0, 9, 201, 'Comedy'),
('Game of Thrones', 'Nine noble families fight for control of the Iron Throne...', 2011, 9.2, 8, 73, 'Fantasy'),
('The Crown', 'This drama series explores the reign of Queen Elizabeth II...', 2016, 8.6, 5, 50, 'Drama');
