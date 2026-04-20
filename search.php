<?php
include("database.php");

$name = $_POST['name'];

$sql = "SELECT * FROM students 
        WHERE LOWER(name) LIKE '%$name%' 
        OR LOWER(email) LIKE '%$name%'";

$res = mysqli_query($con, $sql);

$data = array();

while($row = mysqli_fetch_assoc($res)){
    $data[] = $row;
}

echo json_encode($data);
?>