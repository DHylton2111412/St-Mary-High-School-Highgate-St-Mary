
// Student registration functionality

const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const students = readData("students");

    const student = {
        studentId: document.getElementById("studentId").value.trim(),
        firstName: document.getElementById("firstName").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),
        semester: document.getElementById("semester").value
    };

    if (!student.studentId || !student.firstName || !student.lastName) {
        alert("Please complete all fields.");
        return;
    }

    const exists = students.some(function (record) {
        return record.studentId === student.studentId;
    });

    if (exists) {
        alert("Student ID already exists.");
        return;
    }

    students.push(student);
    saveData("students", students);

    alert("Student registered successfully!");

    studentForm.reset();
    displayStudents();
});

// Display registered students
function displayStudents() {
    loadFinanceStudents();
    const students = readData("students");
    const tableBody = document.getElementById("studentTableBody");

    tableBody.innerHTML = "";


    const selectedSemester = document.getElementById("semesterFilter").value;

    const filteredStudents = students.filter(function (student) {
        return selectedSemester === "all" ||
            student.semester === selectedSemester;
    });

    filteredStudents.forEach(function (student) {

        const row = tableBody.insertRow();

        row.insertCell().textContent = student.studentId;
        row.insertCell().textContent = student.firstName;
        row.insertCell().textContent = student.lastName;
        row.insertCell().textContent = "Semester " + student.semester;

        const actions = row.insertCell();

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = function () {
            editStudent(student.studentId);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = function () {
            deleteStudent(student.studentId);
        };

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

    });
}

displayStudents();

// Delete a student record
function deleteStudent(studentId) {
    const confirmed = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmed) {
        return;
    }

    let students = readData("students");

    students = students.filter(function (student) {
        return student.studentId !== studentId;
    });

    saveData("students", students);

    displayStudents();

    alert("Student deleted successfully!");
}

// Edit an existing student record
function editStudent(studentId) {
    const students = readData("students");

    const student = students.find(function (record) {
        return record.studentId === studentId;
    });

    if (!student) {
        return;
    }

    const firstName = prompt("Enter first name:", student.firstName);
    if (firstName === null) return;

    const lastName = prompt("Enter last name:", student.lastName);
    if (lastName === null) return;

    const semester = prompt("Enter semester (1 or 2):", student.semester);
    if (semester === null) return;

    if (!firstName.trim() || !lastName.trim()) {
        alert("Names cannot be empty.");
        return;
    }

    if (semester !== "1" && semester !== "2") {
        alert("Please enter a valid semester.");
        return;
    }

    student.firstName = firstName.trim();
    student.lastName = lastName.trim();
    student.semester = semester;

    saveData("students", students);
    displayStudents();

    alert("Student updated successfully!");
}

// Refresh the table when the semester filter changes
document.getElementById("semesterFilter")
    .addEventListener("change", displayStudents);

// Load registered students into the grade dropdown
function loadGradeStudents() {
    const students = readData("students");
    const dropdown = document.getElementById("gradeStudent");

    dropdown.innerHTML = '<option value="">Select a Student</option>';

    students.forEach(function (student) {
        const option = document.createElement("option");

        option.value = student.studentId;
        option.textContent = student.studentId + " - " +
            student.firstName + " " + student.lastName;

        dropdown.appendChild(option);
    });
}

loadGradeStudents();

// Save student grades
const gradeForm = document.getElementById("gradeForm");

gradeForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const grades = readData("grades");

    const studentId = document.getElementById("gradeStudent").value;
    const subject = document.getElementById("subject").value;
    const grade = Number(document.getElementById("grade").value);

    if (grade < 0 || grade > 100 || !Number.isFinite(grade)) {
        alert("Please enter a valid grade between 0 and 100.");
        return;
    }

    const existingGrade = grades.find(function (record) {
        return record.studentId === studentId &&
            record.subject === subject;
    });

    if (existingGrade) {
        existingGrade.grade = grade;
    } else {
        grades.push({
            studentId: studentId,
            subject: subject,
            grade: grade
        });
    }

    saveData("grades", grades);

    alert("Grade saved successfully!");

    gradeForm.reset();
    displayGrades();
});

// Display saved academic records
function displayGrades() {
    const grades = readData("grades");
    const students = readData("students");
    const tableBody = document.getElementById("gradeTableBody");

    tableBody.innerHTML = "";

    grades.forEach(function (record) {
        const student = students.find(function (item) {
            return item.studentId === record.studentId;
        });

        if (!student) {
            return;
        }

        const row = tableBody.insertRow();

        row.insertCell().textContent = record.studentId;

        row.insertCell().textContent =
            student.firstName + " " + student.lastName;

        row.insertCell().textContent = record.subject;

        row.insertCell().textContent = record.grade + "%";

        row.insertCell().textContent =
            record.grade >= 50 ? "Pass" : "Fail";

        row.insertCell().textContent = "Pending";
        const actions = row.insertCell();

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.onclick = function () {
            editGrade(record.studentId, record.subject);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            deleteGrade(record.studentId, record.subject);
        };

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

    });
}

displayGrades();


// Edit an existing grade
function editGrade(studentId, subject) {
    const grades = readData("grades");

    const record = grades.find(function (item) {
        return item.studentId === studentId &&
            item.subject === subject;
    });

    if (!record) {
        return;
    }

    const newGrade = prompt("Enter new grade:", record.grade);

    if (newGrade === null) {
        return;
    }

    const grade = Number(newGrade);

    if (newGrade.trim() === "" ||
        !Number.isFinite(grade) ||
        grade < 0 || grade > 100) {
        alert("Please enter a valid grade between 0 and 100.");
        return;
    }

    record.grade = grade;

    saveData("grades", grades);
    displayGrades();

    alert("Grade updated successfully!");
}


// Delete an existing grade
function deleteGrade(studentId, subject) {
    const confirmed = confirm(
        "Are you sure you want to delete this grade?"
    );

    if (!confirmed) {
        return;
    }

    let grades = readData("grades");

    grades = grades.filter(function (record) {
        return !(record.studentId === studentId &&
            record.subject === subject);
    });

    saveData("grades", grades);
    displayGrades();

    alert("Grade deleted successfully!");
}

// Load registered students into the financial form
function loadFinanceStudents() {
    const students = readData("students");
    const dropdown = document.getElementById("financeStudent");

    dropdown.innerHTML = '<option value="">Select a Student</option>';

    students.forEach(function (student) {
        const option = document.createElement("option");

        option.value = student.studentId;
        option.textContent = student.studentId + " - " +
            student.firstName + " " + student.lastName;

        dropdown.appendChild(option);
    });
}

loadFinanceStudents();

// Save financial records
const financeForm = document.getElementById("financeForm");

financeForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const finances = readData("finances");

    const studentId = document.getElementById("financeStudent").value;
    const tuition = Number(document.getElementById("tuition").value);
    const payment = Number(document.getElementById("payment").value);

    if (!Number.isFinite(tuition) ||
        !Number.isFinite(payment) ||
        tuition <= 0 || payment < 0 || payment > tuition) {
        alert("Please enter valid financial amounts.");
        return;
    }

    const balance = Math.round((tuition - payment) * 100) / 100;

    let status;

    if (balance === 0) {
        status = "Paid";
    } else if (payment === 0) {
        status = "Outstanding";
    } else {
        status = "Pending";
    }

    const record = {
        studentId: studentId,
        tuition: tuition,
        payment: payment,
        balance: balance,
        status: status
    };

    const index = finances.findIndex(function (item) {
        return item.studentId === studentId;
    });

    if (index !== -1) {
        finances[index] = record;
    } else {
        finances.push(record);
    }

    saveData("finances", finances);

    alert("Financial record saved successfully!");

    financeForm.reset();
    displayFinances();
});

// Format amounts in Jamaican dollars
function formatMoney(amount) {
    return amount.toLocaleString("en-JM", {
        style: "currency",
        currency: "JMD"
    });
}

// Display saved financial records
function displayFinances() {
    loadTransactionStudents();
    updateFinanceSummary();
    const finances = readData("finances");
    const students = readData("students");
    const tableBody = document.getElementById("financeTableBody");

    tableBody.innerHTML = "";

    finances.forEach(function (record) {
        const student = students.find(function (item) {
            return item.studentId === record.studentId;
        });

        if (!student) {
            return;
        }

        const row = tableBody.insertRow();

        row.insertCell().textContent = record.studentId;

        row.insertCell().textContent =
            student.firstName + " " + student.lastName;

        row.insertCell().textContent = formatMoney(record.tuition);
        row.insertCell().textContent = formatMoney(record.payment);
        row.insertCell().textContent = formatMoney(record.balance);

        const statusCell = row.insertCell();
        statusCell.textContent = record.status;
        statusCell.style.fontWeight = "bold";

        if (record.status === "Paid") {
            statusCell.style.color = "green";
        } else if (record.status === "Pending") {
            statusCell.style.color = "orange";
        } else {
            statusCell.style.color = "red";
        }


        const actions = row.insertCell();

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.onclick = function () {
            editFinance(record.studentId);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            deleteFinance(record.studentId);
        };

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);
    });
}

displayFinances();

// Edit an existing financial record
function editFinance(studentId) {
    const finances = readData("finances");

    const record = finances.find(function (item) {
        return item.studentId === studentId;
    });

    if (!record) {
        return;
    }

    const newTuition = prompt("Enter tuition fee:", record.tuition);
    if (newTuition === null) return;

    const newPayment = prompt("Enter total amount paid:", record.payment);
    if (newPayment === null) return;

    const tuition = Number(newTuition);
    const payment = Number(newPayment);

    if (newTuition.trim() === "" ||
        newPayment.trim() === "" ||
        !Number.isFinite(tuition) ||
        !Number.isFinite(payment) ||
        tuition <= 0 || payment < 0 || payment > tuition) {
        alert("Please enter valid financial amounts.");
        return;
    }

    record.tuition = tuition;
    record.payment = payment;
    record.balance = Math.round((tuition - payment) * 100) / 100;

    if (record.balance === 0) {
        record.status = "Paid";
    } else if (payment === 0) {
        record.status = "Outstanding";
    } else {
        record.status = "Pending";
    }

    saveData("finances", finances);
    displayFinances();

    alert("Financial record updated successfully!");
}

// Delete a financial record
function deleteFinance(studentId) {
    const confirmed = confirm(
        "Are you sure you want to delete this financial record?"
    );

    if (!confirmed) {
        return;
    }

    let finances = readData("finances");

    finances = finances.filter(function (record) {
        return record.studentId !== studentId;
    });

    saveData("finances", finances);
    displayFinances();

    alert("Financial record deleted successfully!");
}

// Calculate the school's financial summary
function updateFinanceSummary() {
    const finances = readData("finances");
    const students = readData("students");

    let totalTuition = 0;
    let totalCollected = 0;
    let totalOutstanding = 0;

    finances.forEach(function (record) {
        const exists = students.some(function (student) {
            return student.studentId === record.studentId;
        });

        if (exists) {
            totalTuition += record.tuition;
            totalCollected += record.payment;
            totalOutstanding += record.balance;
        }
    });

    const collectionRate = totalTuition > 0
        ? (totalCollected / totalTuition) * 100
        : 0;

    document.getElementById("totalTuition").textContent =
        formatMoney(totalTuition);

    document.getElementById("totalCollected").textContent =
        formatMoney(totalCollected);

    document.getElementById("totalOutstanding").textContent =
        formatMoney(totalOutstanding);

    document.getElementById("collectionRate").textContent =
        collectionRate.toFixed(1) + "%";
}

updateFinanceSummary();

// Load students with financial records
function loadTransactionStudents() {
    const students = readData("students");
    const finances = readData("finances");

    const dropdown = document.getElementById("transactionStudent");

    dropdown.innerHTML = '<option value="">Select a Student</option>';

    students.forEach(function (student) {
        const finance = finances.find(function (record) {
            return record.studentId === student.studentId;
        });

        if (finance && finance.balance > 0) {
            const option = document.createElement("option");

            option.value = student.studentId;

            option.textContent = student.firstName + " " +
                student.lastName + " - Balance: " +
                formatMoney(finance.balance);

            dropdown.appendChild(option);
        }
    });
}

loadTransactionStudents();

// Record individual payment transactions
const transactionForm = document.getElementById("transactionForm");

transactionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const finances = readData("finances");
    const transactions = readData("transactions");

    const studentId = document.getElementById("transactionStudent").value;
    const amount = Number(document.getElementById("transactionAmount").value);
    const date = document.getElementById("paymentDate").value;
    const method = document.getElementById("paymentMethod").value;

    const record = finances.find(function (item) {
        return item.studentId === studentId;
    });

    if (!record) {
        alert("Financial record not found.");
        return;
    }

    if (!Number.isFinite(amount) ||
        amount <= 0 || amount > record.balance) {
        alert("Payment must be greater than zero and cannot exceed the outstanding balance.");
        return;
    }

    // Update the student's financial record
    record.payment = Math.round((record.payment + amount) * 100) / 100;
    record.balance = Math.round((record.tuition - record.payment) * 100) / 100;

    record.status = record.balance === 0 ? "Paid" : "Pending";

    // Create a transaction history record
    transactions.push({
        transactionId: "TX-" + Date.now(),
        studentId: studentId,
        amount: amount,
        date: date,
        method: method
    });

    saveData("finances", finances);
    saveData("transactions", transactions);

    transactionForm.reset();
    displayFinances();
    displayTransactions();

    alert("Payment recorded successfully!");
});

// Display payment transaction history
function displayTransactions() {
    const transactions = readData("transactions");
    const students = readData("students");

    const tableBody = document.getElementById("transactionTableBody");

    tableBody.innerHTML = "";

    transactions.forEach(function (record) {
        const student = students.find(function (item) {
            return item.studentId === record.studentId;
        });

        const row = tableBody.insertRow();

        row.insertCell().textContent = record.transactionId;

        row.insertCell().textContent = student
            ? student.firstName + " " + student.lastName
            : "Former Student (" + record.studentId + ")";

        row.insertCell().textContent = formatMoney(record.amount);
        row.insertCell().textContent = record.date;
        row.insertCell().textContent = record.method;
    });
}

displayTransactions();
