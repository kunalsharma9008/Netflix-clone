<?php
require_once '../config/db.php';

$action = isset($_GET['action']) ? $_GET['action'] : '';

if ($action === 'login') {
    login();
    exit();
}

if ($action === 'signup') {
    signup();
    exit();
}

echo json_encode(['success' => false, 'message' => 'Invalid action']);

function login() {
    global $conn;

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
        return;
    }

    $payload = json_decode(file_get_contents('php://input'), true);
    $email = trim($payload['email'] ?? '');
    $password = $payload['password'] ?? '';

    if ($email === '' || $password === '') {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => 'Email and password are required']);
        return;
    }

    $stmt = $conn->prepare('SELECT id, email, password, first_name, last_name, is_active FROM users WHERE email = ? LIMIT 1');
    if (!$stmt) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Server error']);
        return;
    }

    $stmt->bind_param('s', $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if (!$result || $result->num_rows === 0) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Invalid credentials']);
        return;
    }

    $user = $result->fetch_assoc();

    if ((int)$user['is_active'] !== 1) {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Account is inactive']);
        return;
    }

    $storedPassword = $user['password'];
    $passwordMatch = password_verify($password, $storedPassword) || hash_equals($storedPassword, $password);

    if (!$passwordMatch) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Invalid credentials']);
        return;
    }

    unset($user['password']);

    echo json_encode([
        'success' => true,
        'message' => 'Login successful',
        'user' => $user
    ]);
}

function signup() {
    global $conn;

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
        return;
    }

    $payload = json_decode(file_get_contents('php://input'), true);
    $email = trim($payload['email'] ?? '');
    $password = $payload['password'] ?? '';

    if ($email === '' || $password === '') {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => 'Email and password are required']);
        return;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => 'Invalid email format']);
        return;
    }

    if (strlen($password) < 6) {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => 'Password must be at least 6 characters']);
        return;
    }

    $checkStmt = $conn->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
    if (!$checkStmt) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Server error']);
        return;
    }

    $checkStmt->bind_param('s', $email);
    $checkStmt->execute();
    $existing = $checkStmt->get_result();

    if ($existing && $existing->num_rows > 0) {
        http_response_code(409);
        echo json_encode(['success' => false, 'message' => 'Email already registered']);
        return;
    }

    $emailPrefix = explode('@', $email)[0];
    $firstName = ucfirst(substr($emailPrefix, 0, 40));
    $hashedPassword = password_hash($password, PASSWORD_BCRYPT);

    $insertStmt = $conn->prepare('INSERT INTO users (email, password, first_name, is_active) VALUES (?, ?, ?, 1)');
    if (!$insertStmt) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Server error']);
        return;
    }

    $insertStmt->bind_param('sss', $email, $hashedPassword, $firstName);

    if (!$insertStmt->execute()) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Unable to create account']);
        return;
    }

    echo json_encode([
        'success' => true,
        'message' => 'Account created successfully',
        'user' => [
            'id' => $insertStmt->insert_id,
            'email' => $email,
            'first_name' => $firstName,
            'is_active' => 1
        ]
    ]);
}
?>
