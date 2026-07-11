<?php
/**
 * Movies API Endpoint
 * GET: /movies.php?action=getAll - Get all movies
 * GET: /movies.php?action=getById&id=1 - Get movie by ID
 * POST: /movies.php?action=add - Add new movie
 * PUT: /movies.php?action=update&id=1 - Update movie
 * DELETE: /movies.php?action=delete&id=1 - Delete movie
 */

require_once '../config/db.php';

$action = isset($_GET['action']) ? $_GET['action'] : '';

switch($action) {
    case 'getAll':
        getAll();
        break;
    case 'getById':
        getById($_GET['id'] ?? null);
        break;
    case 'add':
        addMovie();
        break;
    case 'update':
        updateMovie($_GET['id'] ?? null);
        break;
    case 'delete':
        deleteMovie($_GET['id'] ?? null);
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Invalid action']);
}

function getAll() {
    global $conn;
    $sql = "SELECT * FROM movies ORDER BY release_year DESC LIMIT 20";
    $result = $conn->query($sql);
    
    if ($result) {
        $movies = [];
        while($row = $result->fetch_assoc()) {
            $movies[] = $row;
        }
        echo json_encode(['success' => true, 'data' => $movies]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
    }
}

function getById($id) {
    global $conn;
    
    if (!$id) {
        echo json_encode(['success' => false, 'message' => 'Movie ID is required']);
        return;
    }
    
    $id = (int)$id;
    $sql = "SELECT * FROM movies WHERE id = $id";
    $result = $conn->query($sql);
    
    if ($result && $result->num_rows > 0) {
        echo json_encode(['success' => true, 'data' => $result->fetch_assoc()]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Movie not found']);
    }
}

function addMovie() {
    global $conn;
    
    $data = json_decode(file_get_contents("php://input"), true);
    
    $title = $conn->real_escape_string($data['title'] ?? '');
    $description = $conn->real_escape_string($data['description'] ?? '');
    $release_year = (int)($data['release_year'] ?? 0);
    $rating = (float)($data['rating'] ?? 0);
    $poster_url = $conn->real_escape_string($data['poster_url'] ?? '');
    $duration = (int)($data['duration'] ?? 0);
    
    if (!$title) {
        echo json_encode(['success' => false, 'message' => 'Title is required']);
        return;
    }
    
    $sql = "INSERT INTO movies (title, description, release_year, rating, poster_url, duration) 
            VALUES ('$title', '$description', $release_year, $rating, '$poster_url', $duration)";
    
    if ($conn->query($sql)) {
        echo json_encode(['success' => true, 'message' => 'Movie added successfully', 'id' => $conn->insert_id]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
    }
}

function updateMovie($id) {
    global $conn;
    
    if (!$id) {
        echo json_encode(['success' => false, 'message' => 'Movie ID is required']);
        return;
    }
    
    $data = json_decode(file_get_contents("php://input"), true);
    $id = (int)$id;
    
    $title = isset($data['title']) ? $conn->real_escape_string($data['title']) : null;
    $description = isset($data['description']) ? $conn->real_escape_string($data['description']) : null;
    $rating = isset($data['rating']) ? (float)$data['rating'] : null;
    
    $updates = [];
    if ($title !== null) $updates[] = "title = '$title'";
    if ($description !== null) $updates[] = "description = '$description'";
    if ($rating !== null) $updates[] = "rating = $rating";
    
    if (empty($updates)) {
        echo json_encode(['success' => false, 'message' => 'No fields to update']);
        return;
    }
    
    $sql = "UPDATE movies SET " . implode(', ', $updates) . " WHERE id = $id";
    
    if ($conn->query($sql)) {
        echo json_encode(['success' => true, 'message' => 'Movie updated successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
    }
}

function deleteMovie($id) {
    global $conn;
    
    if (!$id) {
        echo json_encode(['success' => false, 'message' => 'Movie ID is required']);
        return;
    }
    
    $id = (int)$id;
    $sql = "DELETE FROM movies WHERE id = $id";
    
    if ($conn->query($sql)) {
        echo json_encode(['success' => true, 'message' => 'Movie deleted successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
    }
}
?>
