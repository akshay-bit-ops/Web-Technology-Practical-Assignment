
let students = [];

function addStudent() {

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let course = document.getElementById("course").value;

    if (name == "" || roll == "" || course == "") {
        alert("Please fill all details");
        return;
    }

    let student = {
        name: name,
        roll: roll,
        course: course
    };

    students.push(student);

    showStudents();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("course").value = "";
}

function showStudents() {

    let output = "";

    students.forEach(function(student) {

        output += "<p>" +
            student.name + " - " +
            student.roll + " - " +
            student.course +
            "</p>";

    });

    document.getElementById("details").innerHTML = output;
}
