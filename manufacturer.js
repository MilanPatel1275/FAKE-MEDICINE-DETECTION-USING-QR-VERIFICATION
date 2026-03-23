let qr;

// SHOW FORM
function showForm(){
  document.getElementById("form-section").style.display="block";
  document.getElementById("records-section").style.display="none";
}

// SHOW RECORDS
function showRecords(){
  document.getElementById("form-section").style.display="none";
  document.getElementById("records-section").style.display="block";
  loadRecords();
}

// STORE DATA IN DATABASE
function storeData(){

  const nameVal = document.getElementById("name").value.trim();
  const batchVal = document.getElementById("batch").value.trim();
  const serialVal = document.getElementById("serial").value.trim();
  const mfgVal = document.getElementById("mfg").value;
  const expVal = document.getElementById("exp").value;

  // VALIDATION
  if(!nameVal || !batchVal || !serialVal || !mfgVal || !expVal){
    alert("Please fill required fields");
    return;
  }

  const formData = new FormData();
  formData.append("name", nameVal);
  formData.append("batch", batchVal);
  formData.append("serial", serialVal);
  formData.append("mfg", mfgVal);
  formData.append("exp", expVal);

  fetch("insert_medicine.php", {
    method: "POST",
    body: formData
  })
  .then(res => res.text())
  .then(response => {

    if(response.trim() === "success"){
      alert("Medicine Stored Successfully!");

      generateQR(serialVal);

      document.querySelectorAll("input").forEach(i=>i.value="");

    } else {
      alert("Database Error: " + response);
    }
  })
  .catch(error => {
    alert("Server error!");
    console.log(error);
  });
}

// GENERATE QR
function generateQR(text){
  const box = document.getElementById("qr-box");
  box.innerHTML = "";
  new QRCode(box,{ text:text, width:180, height:180 });
}

// DOWNLOAD QR
function downloadQR(){
  const img = document.querySelector("#qr-box img");
  if(!img){
    alert("Generate QR first!");
    return;
  }
  const link = document.createElement("a");
  link.href = img.src;
  link.download = "qr.png";
  link.click();
}

// LOAD RECORDS FROM DATABASE
function loadRecords(){
  fetch("get_records.php")
  .then(res => res.json())
  .then(data => {

    const table = document.getElementById("recordsTable");
    table.innerHTML = "";

    data.forEach(row => {
      table.innerHTML += `
      <tr>
        <td>${row.medicine_name}</td>
        <td>${row.batch_number}</td>
        <td>${row.serial_number}</td>
        <td>${row.manufacture_date}</td>
        <td>${row.expiry_date}</td>
        <td>
          <button class="delete-btn" onclick="deleteRecord(${row.id})">Delete</button>
        </td>
      </tr>`;
    });

  });
}

// DELETE RECORD
function deleteRecord(id){

  if(!confirm("Delete this record?")) return;

  const formData = new FormData();
  formData.append("id", id);

  fetch("delete_record.php",{
    method:"POST",
    body:formData
  })
  .then(()=>loadRecords());
}
