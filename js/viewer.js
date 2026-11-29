
// Search and filter student records
const searchForm = document.getElementById("searchForm");

function searchStudents() {
    const students = readData("students");
    const finances = readData("finances");

    const search = document.getElementById("studentSearch")
        .value.trim().toLowerCase();

    const semester = document.getElementById("viewerSemester").value;
    const status = document.getElementById("viewerStatus").value;

    const filteredStudents = students.filter(function (student) {

        const fullName = (student.firstName + " " +
            student.lastName).toLowerCase();

        const finance = finances.find(function (record) {
            return record.studentId === student.studentId;
        });

        const paymentStatus = finance ? finance.status : "none";

        const matchesSearch =
            fullName.includes(search) ||
            student.studentId.toLowerCase().includes(search);

        const matchesSemester =
            semester === "all" || student.semester === semester;

        const matchesStatus =
            status === "all" || paymentStatus === status;

        return matchesSearch && matchesSemester && matchesStatus;
    });

    const results = document.getElementById("searchResults");

    results.innerHTML = "";

    document.getElementById("resultCount").textContent =
        filteredStudents.length + " student(s) found";

    filteredStudents.forEach(function (student) {
        const profile = document.createElement("section");

        const heading = document.createElement("h3");
        heading.textContent = student.firstName + " " +
            student.lastName;

        const id = document.createElement("p");
        id.textContent = "Student ID: " + student.studentId;

        const semester = document.createElement("p");
        semester.textContent = "Semester: " + student.semester;

        profile.appendChild(heading);
        profile.appendChild(id);
        profile.appendChild(semester);

        // Display the student's academic records
        const grades = readData("grades");

        const studentGrades = grades.filter(function (record) {
            return record.studentId === student.studentId;
        });

        const academicHeading = document.createElement("h4");
        academicHeading.textContent = "Academic Records";
        profile.appendChild(academicHeading);

        if (studentGrades.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No academic records available.";
            profile.appendChild(message);
        } else {
            const table = document.createElement("table");

            table.innerHTML = `
        <thead>
            <tr>
                <th>Subject</th>
                <th>Grade (%)</th>
                <th>Result</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

            const tableBody = table.querySelector("tbody");

            let total = 0;

            studentGrades.forEach(function (record) {
                const row = tableBody.insertRow();

                row.insertCell().textContent = record.subject;
                row.insertCell().textContent = record.grade + "%";

                const resultCell = row.insertCell();

                resultCell.textContent =
                    record.grade >= 50 ? "Pass" : "Fail";

                resultCell.style.color =
                    record.grade >= 50 ? "green" : "red";

                total += Number(record.grade);
            });

            profile.appendChild(table);

            const average = document.createElement("p");

            average.textContent = "Average Grade: " +
                (total / studentGrades.length).toFixed(1) + "%";

            profile.appendChild(average);
        }

        // Display the student's financial records
        const financialHeading = document.createElement("h4");
        financialHeading.textContent = "Financial Records";
        profile.appendChild(financialHeading);

        const finance = finances.find(function (record) {
            return record.studentId === student.studentId;
        });

        if (!finance) {
            const message = document.createElement("p");
            message.textContent = "No financial records available.";
            profile.appendChild(message);
        } else {
            const money = function (amount) {
                return amount.toLocaleString("en-JM", {
                    style: "currency",
                    currency: "JMD"
                });
            };

            const tuition = document.createElement("p");
            tuition.textContent = "Tuition Fee: " + money(finance.tuition);

            const payment = document.createElement("p");
            payment.textContent = "Amount Paid: " + money(finance.payment);

            const balance = document.createElement("p");
            balance.textContent = "Outstanding Balance: " +
                money(finance.balance);

            const status = document.createElement("p");
            status.textContent = "Payment Status: " + finance.status;

            status.style.fontWeight = "bold";

            if (finance.status === "Paid") {
                status.style.color = "green";
            } else if (finance.status === "Pending") {
                status.style.color = "orange";
            } else {
                status.style.color = "red";
            }

            profile.appendChild(tuition);
            profile.appendChild(payment);
            profile.appendChild(balance);
            profile.appendChild(status);
        }

        // Display the student's payment history
        const transactions = readData("transactions");

        const studentTransactions = transactions.filter(function (record) {
            return record.studentId === student.studentId;
        });

        const transactionHeading = document.createElement("h4");
        transactionHeading.textContent = "Payment Transaction History";

        profile.appendChild(transactionHeading);

        if (studentTransactions.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No payment transactions available.";
            profile.appendChild(message);
        } else {
            const transactionTable = document.createElement("table");

            transactionTable.innerHTML = `
        <thead>
            <tr>
                <th>Transaction ID</th>
                <th>Amount Paid</th>
                <th>Payment Date</th>
                <th>Payment Method</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

            const transactionBody = transactionTable.querySelector("tbody");

            studentTransactions.forEach(function (record) {
                const row = transactionBody.insertRow();

                row.insertCell().textContent = record.transactionId;

                row.insertCell().textContent =
                    record.amount.toLocaleString("en-JM", {
                        style: "currency",
                        currency: "JMD"
                    });

                row.insertCell().textContent = record.date;
                row.insertCell().textContent = record.method;
            });

            profile.appendChild(transactionTable);
        }

        results.appendChild(profile);
    });
}

searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    searchStudents();
});

searchForm.addEventListener("reset", function () {
    setTimeout(searchStudents, 0);
});

searchStudents();

// Print filtered student reports
document.getElementById("printViewer")
    .addEventListener("click", function () {
        window.print();
    });
