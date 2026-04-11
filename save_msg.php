<?php
$conn = new mysqli("localhost", "root", "", "aniversario");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $msg = $_POST['mensaje'];
    $sql = "INSERT INTO confesiones (mensaje) VALUES ('$msg')";
    if ($conn->query($sql) === TRUE) {
        echo "<script>alert('Confesión guardada en mi corazón'); window.location.href='index.php';</script>";
    }
}
?>