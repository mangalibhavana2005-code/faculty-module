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

function loadStudents() {

    let className = document.getElementById("classSelect").value;
    let subject = document.getElementById("subjectSelect").value;

    if (!className || !subject) {
        alert("Please select class and subject!");
        return;
    }

    let students = studentsData[className];
    let tableBody = document.querySelector("#marksTable tbody");
    tableBody.innerHTML = "";

    students.forEach(student => {

        let row = `
            <tr>
                <td>${student.roll}</td>
                <td>${student.name}</td>
                <td><input type="number" min="0" max="30" onchange="calculateTotal(this)"></td>
                <td><input type="number" min="0" max="30" onchange="calculateTotal(this)"></td>
                <td><input type="number" min="0" max="10" onchange="calculateTotal(this)"></td>
                <td class="total">0</td>
            </tr>
        `;

        tableBody.innerHTML += row;
    });

    document.getElementById("marksSection").style.display = "block";
}

function calculateTotal(input) {

    let row = input.parentElement.parentElement;
    let inputs = row.querySelectorAll("input");
    let totalCell = row.querySelector(".total");

    let mid1 = parseInt(inputs[0].value) || 0;
    let mid2 = parseInt(inputs[1].value) || 0;
    let assignment = parseInt(inputs[2].value) || 0;

    let total = mid1 + mid2 + assignment;

    totalCell.innerText = total;
}

function saveMarks() {
    alert("Marks Saved Successfully!");
}
