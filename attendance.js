// Class-wise Students
let studentsData = {
    "2A": [
        { roll: "201", name: "Rahul" },
        { roll: "202", name: "Priya" }
    ],
    "3B": [
        { roll: "301", name: "Arjun" },
        { roll: "302", name: "Sneha" }
    ]
};

let attendanceData = {};

function loadStudents() {

    let selectedClass = document.getElementById("classSelect").value;

    if (!selectedClass) {
        alert("Please select a class!");
        return;
    }

    let students = studentsData[selectedClass];
    let tableBody = document.querySelector("#attendanceTable tbody");
    tableBody.innerHTML = "";

    attendanceData = {};

    students.forEach(student => {

        attendanceData[student.roll] = {
            name: student.name,
            present: 0,
            absent: 0,
            status: ""
        };

        let row = `
            <tr>
                <td>${student.roll}</td>
                <td>${student.name}</td>
                <td>
                    <button class="present-btn" onclick="markPresent('${student.roll}', this)">Present</button>
                    <button class="absent-btn" onclick="markAbsent('${student.roll}', this)">Absent</button>
                </td>
            </tr>
        `;

        tableBody.innerHTML += row;
    });

    document.getElementById("attendanceSection").style.display = "block";
}

function markPresent(roll, btn) {

    attendanceData[roll].status = "present";

    let parent = btn.parentElement;
    parent.children[0].classList.add("active-present");
    parent.children[1].classList.remove("active-absent");
}

function markAbsent(roll, btn) {

    attendanceData[roll].status = "absent";

    let parent = btn.parentElement;
    parent.children[1].classList.add("active-absent");
    parent.children[0].classList.remove("active-present");
}

function saveAttendance() {

    for (let roll in attendanceData) {

        if (attendanceData[roll].status === "present") {
            attendanceData[roll].present += 1;
        }
        else if (attendanceData[roll].status === "absent") {
            attendanceData[roll].absent += 1;
        }
    }

    displaySummary();
    alert("Attendance Saved Successfully!");
}

function displaySummary() {

    let summaryBody = document.querySelector("#summaryTable tbody");
    summaryBody.innerHTML = "";

    for (let roll in attendanceData) {

        let present = attendanceData[roll].present;
        let absent = attendanceData[roll].absent;
        let total = present + absent;
        let percentage = total > 0 ? ((present / total) * 100).toFixed(2) : 0;

        let row = `
            <tr>
                <td>${roll}</td>
                <td>${attendanceData[roll].name}</td>
                <td>${present}</td>
                <td>${absent}</td>
                <td>${percentage}%</td>
            </tr>
        `;

        summaryBody.innerHTML += row;
    }
}
