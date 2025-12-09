<?php
// Handle preflight OPTIONS request
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
// Accept localhost on any port
if (strpos($origin, 'http://localhost') === 0 || strpos($origin, 'http://127.0.0.1') === 0) {
    header("Access-Control-Allow-Origin: $origin");
    header("Access-Control-Allow-Credentials: true");
}
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

header("Content-Type: application/json");

session_start();

require_once "db.php";

$data = json_decode(file_get_contents("php://input"), true);
$username = $data["username"] ?? "";
$email = $data["email"] ?? "";
$password = $data["password"] ?? "";
$userRole = $data["userRole"] ?? "customer"; // Default to customer if not specified

// Validate input
if (!$username || !$email || !$password) {
    echo json_encode(["success" => false, "message" => "Missing required fields"]);
    exit;
}

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(["success" => false, "message" => "Invalid email format"]);
    exit;
}

// Validate password strength (minimum 6 characters)
if (strlen($password) < 6) {
    echo json_encode(["success" => false, "message" => "Password must be at least 6 characters"]);
    exit;
}

$hashed = password_hash($password, PASSWORD_DEFAULT);

// Determine which table to insert into based on user role
try {
    if ($userRole === "admin") {
        // Insert into admins table
        $stmt = $pdo->prepare("INSERT INTO admins (username, email, password) VALUES (:username, :email, :password)");
    } else {
        // Insert into customers table
        $stmt = $pdo->prepare("INSERT INTO customers (username, email, password) VALUES (:username, :email, :password)");
    }
    
    $stmt->execute(["username" => $username, "email" => $email, "password" => $hashed]);
    
    // Get the newly inserted user ID
    $userId = $pdo->lastInsertId();
    
    // Set session data for automatic login after registration
    $_SESSION["user_id"] = $userId;
    $_SESSION["role"] = $userRole;
    $_SESSION["email"] = $email;
    $_SESSION["username"] = $username;
    
    http_response_code(200);
    echo json_encode([
        "success" => true,
        "message" => "Registration successful",
        "userId" => $userId,
        "username" => $username,
        "email" => $email,
        "role" => $userRole
    ]);
} catch (PDOException $e) {
    // Check if it's a duplicate entry error
    if (strpos($e->getMessage(), "Duplicate") !== false || strpos($e->getMessage(), "UNIQUE") !== false) {
        http_response_code(409);
        echo json_encode(["success" => false, "message" => "Email or username already registered"]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Registration failed: " . $e->getMessage()]);
    }
}

