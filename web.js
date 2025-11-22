document.getElementById("attendanceForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("studentName").value;

    document.getElementById("attendanceMsg").innerText =
        name + " is marked Present ✔";

    document.getElementById("studentName").value = "";
});
