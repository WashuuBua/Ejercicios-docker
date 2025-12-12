<?php
$host = 'db'; 
$dbname = 'miapp';
$user = 'usuario';
$pass = 'password';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass);
    echo "<h1>¡Conexión exitosa con Docker Compose! 🐳</h1>";
    echo "<p>PHP se ha conectado correctamente a MySQL.</p>";
} catch(PDOException $e) {
    echo "<h1>Error de conexión</h1>";
    echo "<p>" . $e->getMessage() . "</p>";
}
?>