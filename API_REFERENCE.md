# Quick API Reference Guide

## Base URL
```
http://localhost/Netflix/backend/api/
```

---

## MOVIES API

### Get All Movies
```bash
curl http://localhost/Netflix/backend/api/movies.php?action=getAll
```

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "title": "The Shawshank Redemption",
            "description": "Two imprisoned men bond over a number of years...",
            "release_year": 1994,
            "rating": 9.3,
            "poster_url": "http://example.com/poster.jpg",
            "duration": 142,
            "genre": "Drama"
        }
    ]
}
```

### Get Single Movie
```bash
curl http://localhost/Netflix/backend/api/movies.php?action=getById&id=1
```

### Add New Movie
```bash
curl -X POST http://localhost/Netflix/backend/api/movies.php?action=add \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Movie",
    "description": "Movie description",
    "release_year": 2024,
    "rating": 8.5,
    "poster_url": "http://example.com/poster.jpg",
    "duration": 120,
    "genre": "Action"
  }'
```

### Update Movie
```bash
curl -X PUT http://localhost/Netflix/backend/api/movies.php?action=update&id=1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "rating": 9.0
  }'
```

### Delete Movie
```bash
curl -X DELETE http://localhost/Netflix/backend/api/movies.php?action=delete&id=1
```

---

## TV SHOWS API

### Get All TV Shows
```bash
curl http://localhost/Netflix/backend/api/tvshows.php?action=getAll
```

### Get Single TV Show
```bash
curl http://localhost/Netflix/backend/api/tvshows.php?action=getById&id=1
```

### Add New TV Show
```bash
curl -X POST http://localhost/Netflix/backend/api/tvshows.php?action=add \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Series",
    "description": "Series description",
    "release_year": 2024,
    "rating": 8.5,
    "poster_url": "http://example.com/poster.jpg",
    "seasons": 2,
    "episodes": 16,
    "genre": "Drama"
  }'
```

### Update TV Show
```bash
curl -X PUT http://localhost/Netflix/backend/api/tvshows.php?action=update&id=1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "seasons": 3
  }'
```

### Delete TV Show
```bash
curl -X DELETE http://localhost/Netflix/backend/api/tvshows.php?action=delete&id=1
```

---

## JavaScript Examples

### Fetch All Movies
```javascript
async function getAllMovies() {
    try {
        const response = await fetch('http://localhost/Netflix/backend/api/movies.php?action=getAll');
        const data = await response.json();
        console.log(data.data);
    } catch (error) {
        console.error('Error:', error);
    }
}
```

### Add Movie via JavaScript
```javascript
async function addMovie() {
    const movieData = {
        title: "New Movie",
        description: "Description here",
        release_year: 2024,
        rating: 8.5,
        poster_url: "https://example.com/poster.jpg",
        duration: 120,
        genre: "Action"
    };

    try {
        const response = await fetch('http://localhost/Netflix/backend/api/movies.php?action=add', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(movieData)
        });
        const result = await response.json();
        console.log(result);
    } catch (error) {
        console.error('Error:', error);
    }
}
```

### Update Movie via JavaScript
```javascript
async function updateMovie(movieId, updates) {
    try {
        const response = await fetch(
            `http://localhost/Netflix/backend/api/movies.php?action=update&id=${movieId}`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updates)
            }
        );
        const result = await response.json();
        console.log(result);
    } catch (error) {
        console.error('Error:', error);
    }
}

// Usage
updateMovie(1, { title: "Updated Title", rating: 9.0 });
```

### Delete Movie via JavaScript
```javascript
async function deleteMovie(movieId) {
    try {
        const response = await fetch(
            `http://localhost/Netflix/backend/api/movies.php?action=delete&id=${movieId}`,
            {
                method: 'DELETE'
            }
        );
        const result = await response.json();
        console.log(result);
    } catch (error) {
        console.error('Error:', error);
    }
}

// Usage
deleteMovie(1);
```

---

## Common Data Fields

### Movie Object
```json
{
    "id": 1,
    "title": "Movie Title",
    "description": "Full description",
    "release_year": 2024,
    "rating": 8.5,
    "poster_url": "https://example.com/poster.jpg",
    "duration": 120,
    "genre": "Action"
}
```

### TV Show Object
```json
{
    "id": 1,
    "title": "TV Show Title",
    "description": "Full description",
    "release_year": 2024,
    "rating": 8.5,
    "poster_url": "https://example.com/poster.jpg",
    "seasons": 2,
    "episodes": 16,
    "genre": "Drama"
}
```

---

## Testing with Postman

1. Open Postman
2. Set request type (GET, POST, PUT, DELETE)
3. Enter URL: `http://localhost/Netflix/backend/api/movies.php?action=getAll`
4. For POST/PUT requests:
   - Go to Body tab
   - Select "raw"
   - Choose "JSON" from dropdown
   - Paste JSON data
5. Click Send

---

## Error Responses

### Invalid Action
```json
{
    "success": false,
    "message": "Invalid action"
}
```

### Missing Required Fields
```json
{
    "success": false,
    "message": "Title is required"
}
```

### Database Error
```json
{
    "success": false,
    "message": "Query failed: [error details]"
}
```

### Not Found
```json
{
    "success": false,
    "message": "Movie not found"
}
```
