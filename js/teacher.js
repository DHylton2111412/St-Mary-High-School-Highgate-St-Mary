
// Load students based on subject and semester
const subjectForm = document.getElementById("subjectForm");

let activeSubject = "";

subjectForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const subject = document.getElementById("teacherSubject").value;
    const semester = document.getElementById("teacherSemester").value;

    activeSubject = subject;

    const students = readData("students");
    const grades = readData("grades");

    const tableBody = document.getElementById("teacherGradeBody");

    tableBody.innerHTML = "";

    document.getElementById("selectedSubject").textContent =
        subject + " - Semester " + semester;

    const filteredStudents = students.filter(function (student) {
        return student.semester === semester;
    });

    filteredStudents.forEach(function (student) {
        const row = tableBody.insertRow();

        row.insertCell().textContent = student.studentId;

        row.insertCell().textContent =
            student.firstName + " " + student.lastName;

        row.insertCell().textContent = student.semester;

        const input = document.createElement("input");

        input.type = "number";
        input.min = "0";
        input.max = "100";
        input.dataset.studentId = student.studentId;

        const existingGrade = grades.find(function (record) {
            return record.studentId === student.studentId &&
                record.subject === subject;
        });

        if (existingGrade) {
            input.value = existingGrade.grade;
        }

        row.insertCell().appendChild(input);
    });

    if (filteredStudents.length === 0) {
        alert("No students found for this semester.");
    }
});

// Save grades for multiple students
const batchGradeForm = document.getElementById("batchGradeForm");

batchGradeForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (activeSubject === "") {
        alert("Please select a subject and load students first.");
        return;
    }

    const grades = readData("grades");

    const inputs = document.querySelectorAll(
        "#teacherGradeBody input"
    );

    let savedCount = 0;

    inputs.forEach(function (input) {
        if (input.value.trim() === "") {
            return;
        }

        const studentId = input.dataset.studentId;
        const grade = Number(input.value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            return;
        }

        const existingGrade = grades.find(function (record) {
            return record.studentId === studentId &&
                record.subject === activeSubject;
        });

        if (existingGrade) {
            existingGrade.grade = grade;
        } else {
            grades.push({
                studentId: studentId,
                subject: activeSubject,
                grade: grade
            });
        }

        savedCount++;
    });

    if (savedCount === 0) {
        alert("Please enter at least one valid grade.");
        return;
    }

    saveData("grades", grades);

    alert(savedCount + " student grade(s) saved successfully!");
});

// Load students for report card generation
function loadReportStudents() {
    const students = readData("students");
    const dropdown = document.getElementById("reportStudent");

    dropdown.innerHTML = '<option value="">Select a Student</option>';

    students.forEach(function (student) {
        const option = document.createElement("option");

        option.value = student.studentId;
        option.textContent = student.studentId + " - " +
            student.firstName + " " + student.lastName;

        dropdown.appendChild(option);
    });
}

loadReportStudents();

// Generate a student report card
const reportForm = document.getElementById("reportForm");

reportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const studentId = document.getElementById("reportStudent").value;

    const students = readData("students");
    const grades = readData("grades");

    const student = students.find(function (record) {
        return record.studentId === studentId;
    });

    if (!student) {
        alert("Student not found.");
        return;
    }

    const studentGrades = grades.filter(function (record) {
        return record.studentId === studentId;
    });

    document.getElementById("reportCard").hidden = true;

    if (studentGrades.length === 0) {
        alert("No grades available for this student.");
        return;
    }

    document.getElementById("reportId").textContent = student.studentId;

    document.getElementById("reportName").textContent =
        student.firstName + " " + student.lastName;

    document.getElementById("reportSemester").textContent =
        "Semester " + student.semester;

    const tableBody = document.getElementById("reportTableBody");

    tableBody.innerHTML = "";

    let total = 0;
    let passed = 0;
    let failed = 0;

    studentGrades.forEach(function (record) {
        const row = tableBody.insertRow();

        row.insertCell().textContent = record.subject;
        row.insertCell().textContent = record.grade + "%";

        const result = record.grade >= 50 ? "Pass" : "Fail";

        row.insertCell().textContent = result;

        total += Number(record.grade);

        if (record.grade >= 50) {
            passed++;
        } else {
            failed++;
        }
    });

    const average = total / studentGrades.length;

    document.getElementById("reportAverage").textContent =
        average.toFixed(1) + "%";

    document.getElementById("reportPassed").textContent = passed;
    document.getElementById("reportFailed").textContent = failed;

    document.getElementById("reportResult").textContent =
        average >= 50 ? "Pass" : "Fail";

    document.getElementById("reportCard").hidden = false;
});

// Print the generated report card
document.getElementById("printReport")
    .addEventListener("click", function () {
        window.print();
    });

// Subjects assigned to the demonstration teacher
const assignedSubjects = [
    "Mathematics",
    "Science",
    "Information Technology"
];

function loadAssignedSubjects() {
    const dropdown = document.getElementById("teacherSubject");

    dropdown.innerHTML =
        '<option value="">Select Subject</option>';

    assignedSubjects.forEach(function (subject) {
        const option = document.createElement("option");

        option.value = subject;
        option.textContent = subject;

        dropdown.appendChild(option);
    });
}

loadAssignedSubjects();
