<?php
include "db_connect.php";

$id = $_POST['id'];

$conn->query("DELETE FROM medicines WHERE id=$id");
?>
