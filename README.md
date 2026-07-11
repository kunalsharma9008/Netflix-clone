# Netflix - Full Stack Web Application

A Netflix clone built with HTML, CSS, JavaScript, PHP, and MySQL.

## Project Structure

```
Netflix/
├── frontend/                 # Frontend files
│   ├── index.html           # Main HTML file
│   ├── css/
│   │   └── style.css        # Stylesheet
│   ├── js/
│   │   └── main.js          # JavaScript for API calls
│   └── assets/
│       └── img/             # Images folder
├── backend/                 # Backend API files
│   ├── config/
│   │   └── db.php           # Database configuration
│   ├── api/
│   │   ├── movies.php       # Movies API
│   │   └── tvshows.php      # TV Shows API
│   └── index.php            # Backend entry point
├── database/
│   └── schema.sql           # Database schema and sample data
└── .htaccess                # Apache configuration
```

## Setup Instructions

### 1. Install Prerequisites
- Install [XAMPP](https://www.apachefriends.org/) or any PHP server with MySQL

### 2. Database Setup
- Open phpMyAdmin (usually at `http://localhost/phpmyadmin`)
- Create a new database named `netflix_db` (or use the name you prefer)
- Import the `database/schema.sql` file:
  - Click on the database
  - Go to Import tab
  - Select `schema.sql` and click Import
  - This will create all tables and add sample data

### 3. Update Database Configuration
- Open [backend/config/db.php](backend/config/db.php)
- Update these lines with your MySQL credentials:
  ```php
  define('DB_HOST', 'localhost');      // Your MySQL host
  define('DB_USER', 'root');           // Your MySQL username
  define('DB_PASS', '');               // Your MySQL password
  define('DB_NAME', 'netflix_db');     // Your database name
  ```

### 4. Configure Frontend API URL
- Open [frontend/js/main.js](frontend/js/main.js)
- Update the API_BASE_URL to match your server:
  ```javascript
  const API_BASE_URL = 'http://localhost/Netflix/backend/api';
  ```

### 5. Run the Application
- Place the Netflix folder in your web server's root directory:
  - XAMPP: `C:\xampp\htdocs\Netflix`
  - WAMP: `C:\wamp\www\Netflix`
  - LAMP: `/var/www/html/Netflix`

- Access the frontend at: `http://localhost/Netflix/frontend/`
- Access the backend at: `http://localhost/Netflix/backend/`

## API Endpoints

### Movies API
- `GET /api/movies.php?action=getAll` - Get all movies
- `GET /api/movies.php?action=getById&id=1` - Get specific movie
- `POST /api/movies.php?action=add` - Add new movie
- `PUT /api/movies.php?action=update&id=1` - Update movie
- `DELETE /api/movies.php?action=delete&id=1` - Delete movie

### TV Shows API
- `GET /api/tvshows.php?action=getAll` - Get all TV shows
- `GET /api/tvshows.php?action=getById&id=1` - Get specific TV show
- `POST /api/tvshows.php?action=add` - Add new TV show
- `PUT /api/tvshows.php?action=update&id=1` - Update TV show
- `DELETE /api/tvshows.php?action=delete&id=1` - Delete TV show

## Example: Adding a Movie via API

```javascript
const newMovie = {
    title: "Avengers: Endgame",
    description: "After the devastating events...",
    release_year: 2019,
    rating: 8.4,
    poster_url: "https://example.com/poster.jpg",
    duration: 181,
    genre: "Action"
};

fetch('http://localhost/Netflix/backend/api/movies.php?action=add', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(newMovie)
})
.then(response => response.json())
.then(data => console.log(data));
```

## Database Schema

### Movies Table
- id, title, description, release_year, rating, poster_url, duration, genre, created_at, updated_at

### TV Shows Table
- id, title, description, release_year, rating, poster_url, seasons, episodes, genre, created_at, updated_at

### Users Table
- id, email, password, first_name, last_name, profile_picture, subscription_plan, is_active, created_at, updated_at

### Additional Tables
- watchlist, watch_history, reviews

## Next Steps to Enhance

1. **Authentication System**
   - User registration and login
   - JWT or session-based authentication
   - Password hashing with bcrypt

2. **Search & Filtering**
   - Search by title, genre, year
   - Filter by rating, release date

3. **User Features**
   - Watchlist management
   - Watch history
   - User ratings and reviews

4. **Advanced Features**
   - Video streaming (requires video hosting service)
   - Recommendations system
   - User profiles and multiple profiles per account
   - Admin dashboard

## Security Notes

⚠️ **Important Security Considerations:**
- Always use prepared statements for database queries (current code uses string escaping)
- Hash passwords using `password_hash()` and `password_verify()`
- Implement proper CORS policies for production
- Use HTTPS in production
- Validate and sanitize all user inputs
- Store sensitive data like API keys in environment variables

## Troubleshooting

### Database Connection Error
- Check if MySQL is running
- Verify database credentials in [backend/config/db.php](backend/config/db.php)
- Ensure database `netflix_db` exists

### API Returns 404
- Check if URL paths are correct
- Verify .htaccess is properly configured
- Ensure mod_rewrite is enabled in Apache

### CORS Errors
- Update CORS headers in [backend/config/db.php](backend/config/db.php)
- Check if frontend URL is added to Access-Control-Allow-Origin

## License
Free to use for personal and educational purposes.
