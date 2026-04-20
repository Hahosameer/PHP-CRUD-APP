<?php
include("database.php");
$id=$_POST['id'];

$sql="DELETE FROM students where id = '$id'";

if(mysqli_query($con , $sql)){
    echo "Delete SuccessFully";
    }else{

        echo "Delete SuccessFully";
    };



?>