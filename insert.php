<?php
include("database.php");
// print_r($_POST);

$id = $_POST['id'];
$name = $_POST['userName'];
$email = $_POST['userEmail'];
$password = $_POST['userPassword'];


$sql = "INSERT INTO students (id,name, email, password) VALUES ('$id','$name', '$email', '$password') ON Duplicate key update name='$name',email='$email',password='$password'";

if(mysqli_query($con, $sql)){
    echo "Add Successfully";
}else{
    echo "Not added: " . mysqli_error($con);
}

?>