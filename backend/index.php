<?php
/**
 * Netflix Backend - Main Entry Point
 * Routes all API requests to appropriate endpoints
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

echo json_encode([
    'success' => true,
    'message' => 'Netflix API Server is running',
    'endpoints' => [
        'movies' => '/api/movies.php',
        'tvshows' => '/api/tvshows.php',
        'users' => '/api/users.php',
        'auth' => '/api/auth.php'
    ]
]);
?>
