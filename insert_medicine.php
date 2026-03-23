<?php
include "db_connect.php";

$name = $_POST['name'];
$batch = $_POST['batch'];
$serial = $_POST['serial'];
$mfg = $_POST['mfg'];
$exp = $_POST['exp'];

$sql = "INSERT INTO medicines
(medicine_name, batch_number, serial_number, manufacture_date, expiry_date)
VALUES
('$name','$batch','$serial','$mfg','$exp')";

if($conn->query($sql)){
    echo "success";
}else{
    echo "error";
}
?>
