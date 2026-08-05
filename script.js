// ==========================
// Student Management System
// ==========================

let studentID = 1;

// Current Date & Time
setInterval(() => {
    const date = document.getElementById("date");
    if (date) {
        date.innerHTML = new Date().toLocaleString();
    }
}, 1000);

// ==========================
// Dark Mode
// ==========================

function toggleMode() {
    document.body.classList.toggle("dark");
}

// ==========================
// Add Student
// ==========================

function addStudent() {

    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let department = document.getElementById("department").value;
    let semester = document.getElementById("semester").value;

    if(name=="" || roll=="" || email=="" || phone==""){
        alert("Please fill all required fields.");
        return;
    }

    let table = document.getElementById("studentTable");

    let row = table.insertRow();

    row.innerHTML = `
        <td>
            <img src="https://via.placeholder.com/45"
            style="width:45px;height:45px;border-radius:50%;">
        </td>

        <td>${studentID++}</td>

        <td>${name}</td>

        <td>${roll}</td>

        <td>${department}</td>

        <td>${semester}</td>

        <td>${email}</td>

        <td>${phone}</td>

        <td>
            <span style="
            background:#28a745;
            color:white;
            padding:5px 12px;
            border-radius:20px;">
            Active
            </span>
        </td>

        <td>

            <button class="action-btn edit"
            onclick="editStudent(this)">
            ✏
            </button>

            <button class="action-btn delete"
            onclick="deleteStudent(this)">
            🗑
            </button>

        </td>
    `;

    clearForm();

    updateTotal();

    alert("Student Added Successfully!");

}

// ==========================
// Clear Form
// ==========================

function clearForm(){

document.getElementById("name").value="";
document.getElementById("roll").value="";
document.getElementById("email").value="";
document.getElementById("phone").value="";
document.getElementById("course").value="";

}

// ==========================
// Delete Student
// ==========================

function deleteStudent(button){

if(confirm("Are you sure?")){

button.parentElement.parentElement.remove();

updateTotal();

alert("Student Deleted");

}

}

// ==========================
// Edit Student
// ==========================

function editStudent(button){

let row=button.parentElement.parentElement;

document.getElementById("name").value=row.cells[2].innerHTML;

document.getElementById("roll").value=row.cells[3].innerHTML;

document.getElementById("department").value=row.cells[4].innerHTML;

document.getElementById("semester").value=row.cells[5].innerHTML;

document.getElementById("email").value=row.cells[6].innerHTML;

document.getElementById("phone").value=row.cells[7].innerHTML;

row.remove();

updateTotal();

}

// ==========================
// Search Student
// ==========================

function searchStudent(){

let input=document.getElementById("search").value.toUpperCase();

let table=document.getElementById("studentTable");

let tr=table.getElementsByTagName("tr");

for(let i=0;i<tr.length;i++){

let td=tr[i].getElementsByTagName("td")[2];

if(td){

let txt=td.textContent;

if(txt.toUpperCase().indexOf(input)>-1){

tr[i].style.display="";

}else{

tr[i].style.display="none";

}

}

}

}

// ==========================
// Total Students
// ==========================

function updateTotal(){

let total=document.getElementById("studentTable").rows.length;

document.getElementById("total").innerHTML=total;

}

// ==========================
// Print Students
// ==========================

function printStudents(){

window.print();

}

// ==========================
// Export PDF
// ==========================

function exportPDF(){

alert("PDF Export Feature Coming Soon");

}

// ==========================
// Export Excel
// ==========================

function exportExcel(){

alert("Excel Export Feature Coming Soon");

}

// ==========================
// Backup
// ==========================

function backup(){

alert("Database Backup Coming Soon");

}