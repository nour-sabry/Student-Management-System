const nameInput = document.getElementById("studentName");
const gradeInput = document.getElementById("studentGrade");
const addButton = document.getElementById("addButton");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("searchInput");
const attendanceFilter = document.getElementById("attendanceFilter");
let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

addButton.addEventListener("click", function () {
    const name = nameInput.value.trim();
    const grade = Number(gradeInput.value);

    if (name === "" || gradeInput.value === "") {
        alert("Please enter student information!");
        return;
    }

    if (grade < 0 || grade > 100) {
        alert("Grade must be between 0 and 100!");
        return;
    }
  const studentExists = students.some(student =>
    student.name.toLowerCase() === name.toLowerCase()
);

if (studentExists) {
    alert("This student already exists!");
    return;
}

    students.push({
        id: Date.now(),
        name: name,
        grade: grade,
        attendance: "Present"
    });

    saveStudents();
    nameInput.value = "";
    gradeInput.value = "";
    displayStudents();
});

function displayStudents() {
    studentList.innerHTML = "";

    const search = searchInput.value.toLowerCase();

    const selectedAttendance = attendanceFilter.value;

const filtered = students.filter(student => {
    const matchesName = student.name.toLowerCase().includes(search);

    const matchesAttendance =
        selectedAttendance === "All" ||
        student.attendance === selectedAttendance;

    return matchesName && matchesAttendance;
});

    filtered.forEach(student => {
        const div = document.createElement("div");

        div.style.padding = "12px";
        div.style.marginBottom = "10px";
        div.style.border = "1px solid #ddd";
        div.style.borderRadius = "8px";

        const title = document.createElement("strong");
        title.textContent = student.name;

        const grade = document.createElement("p");
        grade.textContent = "Grade: " + student.grade;

        const attendance = document.createElement("p");
        attendance.textContent = "Attendance: " + student.attendance;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
      editButton.style.background = "#2563eb";
        editButton.style.marginRight = "5px";

        editButton.addEventListener("click", function () {
            editStudent(student.id);
        });

        const presentButton = document.createElement("button");
        presentButton.textContent = "Present";
      presentButton.style.background = "#16a34a";
        presentButton.style.marginRight = "5px";

        presentButton.addEventListener("click", function () {
            changeAttendance(student.id, "Present");
        });

        const absentButton = document.createElement("button");
        absentButton.textContent = "Absent";
      absentButton.style.background = "#ea580c";
        absentButton.style.marginRight = "5px";

        absentButton.addEventListener("click", function () {
            changeAttendance(student.id, "Absent");
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
      deleteButton.style.background = "#dc2626";

        deleteButton.addEventListener("click", function () {
            deleteStudent(student.id);
        });

        div.append(
            title,
            grade,
            attendance,
            editButton,
            presentButton,
            absentButton,
            deleteButton
        );

        studentList.appendChild(div);
    });

    updateDashboard();
}

function editStudent(id) {
    const student = students.find(s => s.id === id);

    const newName = prompt("Enter new name:", student.name);

    if (newName === null || newName.trim() === "") return;

    const newGrade = prompt("Enter new grade:", student.grade);

    if (newGrade === null || newGrade.trim() === "") return;

    const grade = Number(newGrade);

    if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
        alert("Grade must be between 0 and 100!");
        return;
    }

    student.name = newName.trim();
    student.grade = grade;

    saveStudents();
    displayStudents();
}

function changeAttendance(id, status) {
    const student = students.find(s => s.id === id);

    student.attendance = status;

    saveStudents();
    displayStudents();
}
function updateDashboard() {
    document.getElementById("totalStudents").textContent = students.length;

    document.getElementById("presentStudents").textContent =
        students.filter(student => student.attendance === "Present").length;

    document.getElementById("absentStudents").textContent =
        students.filter(student => student.attendance === "Absent").length;

    const totalGrades = students.reduce(
        (sum, student) => sum + student.grade, 0
    );

    const average = students.length
        ? (totalGrades / students.length).toFixed(2)
        : 0;

    document.getElementById("averageGrade").textContent = average;
}

function deleteStudent(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
        return;
    }

    students = students.filter(s => s.id !== id);

    saveStudents();
    displayStudents();
}


searchInput.addEventListener("input", displayStudents);
attendanceFilter.addEventListener("change", displayStudents);
const resetButton = document.querySelector("#resetButton");
console.log(resetButton);

resetButton.addEventListener("click", function () {
  alert("Reset button works!");
    searchInput.value = "";
    attendanceFilter.value = "All";
    displayStudents();
});

displayStudents();
const exportButton = document.getElementById("exportButton");

exportButton.addEventListener("click", function () {
    let csv = "Name,Grade,Attendance\n";

    students.forEach(student => {
        csv += `${student.name},${student.grade},${student.attendance}\n`;
    });

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "students.csv";
    link.click();

    URL.revokeObjectURL(link.href);
});
const sortButton = document.getElementById("sortButton");

let ascending = false;

sortButton.addEventListener("click", function () {
    students.sort((a, b) => {
        return ascending
            ? a.grade - b.grade
            : b.grade - a.grade;
    });

    ascending = !ascending;

    displayStudents();
});