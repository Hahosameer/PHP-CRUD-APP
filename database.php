<?php
$con = mysqli_connect("localhost", "root", "", "student");

if(!$con){
    die("Connection failed: " . mysqli_connect_error());
}
?>