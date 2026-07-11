<?php
/**
 * TV Shows API Endpoint
 * GET: /tvshows.php?action=getAll - Get all TV shows
 * GET: /tvshows.php?action=getById&id=1 - Get TV show by ID
 * POST: /tvshows.php?action=add - Add new TV show
 * PUT: /tvshows.php?action=update&id=1 - Update TV show
 * DELETE: /tvshows.php?action=delete&id=1 - Delete TV show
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
        addTVShow();
        break;
    case 'update':
        updateTVShow($_GET['id'] ?? null);
        break;
    case 'delete':
        deleteTVShow($_GET['id'] ?? null);
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Invalid action']);
}

function getAll() {
    global $conn;
    $sql = "SELECT * FROM tv_shows ORDER BY release_year DESC LIMIT 20";
    $result = $conn->query($sql);
    
    if ($result) {
        $shows = [];
        while($row = $result->fetch_assoc()) {
            $shows[] = $row;
        }
        echo json_encode(['success' => true, 'data' => $shows]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
    }
}

function getById($id) {
    global $conn;
    
    if (!$id) {
        echo json_encode(['success' => false, 'message' => 'TV Show ID is required']);
        return;
    }
    
    $id = (int)$id;
    $sql = "SELECT * FROM tv_shows WHERE id = $id";
    $result = $conn->query($sql);
    
    if ($result && $result->num_rows > 0) {
        echo json_encode(['success' => true, 'data' => $result->fetch_assoc()]);
    } else {
        echo json_encode(['success' => false, 'message' => 'TV Show not found']);
    }
}

function addTVShow() {
    global $conn;
    
    $data = json_decode(file_get_contents("php://input"), true);
    
    $title = $conn->real_escape_string($data['title'] ?? '');
    $description = $conn->real_escape_string($data['description'] ?? '');
    $release_year = (int)($data['release_year'] ?? 0);
    $rating = (float)($data['rating'] ?? 0);
    $poster_url = $conn->real_escape_string($data['poster_url'] ?? '');
    $seasons = (int)($data['seasons'] ?? 0);
    
    if (!$title) {
        echo json_encode(['success' => false, 'message' => 'Title is required']);
        return;
    }
    
    $sql = "INSERT INTO tv_shows (title, description, release_year, rating, poster_url, seasons) 
            VALUES ('$title', '$description', $release_year, $rating, '$poster_url', $seasons)";
    
    if ($conn->query($sql)) {
        echo json_encode(['success' => true, 'message' => 'TV Show added successfully', 'id' => $conn->insert_id]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
    }
}

function updateTVShow($id) {
    global $conn;
    
    if (!$id) {
        echo json_encode(['success' => false, 'message' => 'TV Show ID is required']);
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
    
    $sql = "UPDATE tv_shows SET " . implode(', ', $updates) . " WHERE id = $id";
    
    if ($conn->query($sql)) {
        echo json_encode(['success' => true, 'message' => 'TV Show updated successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
    }
}

function deleteTVShow($id) {
    global $conn;
    
    if (!$id) {
        echo json_encode(['success' => false, 'message' => 'TV Show ID is required']);
        return;
    }
    
    $id = (int)$id;
    $sql = "DELETE FROM tv_shows WHERE id = $id";
    
    if ($conn->query($sql)) {
        echo json_encode(['success' => true, 'message' => 'TV Show deleted successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
    }
}
?>
