<?php
include "db_connect.php";

$serial = trim($_POST['serial']);

$sql = "SELECT * FROM medicines WHERE serial_number='$serial'";
$result = $conn->query($sql);

if($result->num_rows > 0){

$row = $result->fetch_assoc();

echo "
<div style='background:#ecfdf5;padding:20px;border-radius:12px;color:#065f46'>
<h2>✅ REAL MEDICINE</h2>
<b>Medicine:</b> ".$row['medicine_name']."<br>
<b>Batch:</b> ".$row['batch_number']."<br>
<b>Expiry:</b> ".$row['expiry_date']."
</div>";

}else{

echo "
<div style='background:#fee2e2;padding:20px;border-radius:12px;color:#7f1d1d'>
<h2>❌ INVALID MEDICINE</h2>
Serial not found in database.
</div>";

}
?>
