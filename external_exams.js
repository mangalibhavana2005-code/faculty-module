const form = document.getElementById("examForm");
const tableBody = document.querySelector("#examTable tbody");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const className = document.getElementById("classSelect").value;
    const semester = document.getElementById("semester").value;
    const subject = document.getElementById("subject").value;
    const examDate = document.getElementById("examDate").value;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${className}</td>
        <td>${semester}</td>
        <td>${subject}</td>
        <td>${examDate}</td>
        <td><button class="delete-btn">Delete</button></td>
    `;

    tableBody.appendChild(row);

    row.querySelector(".delete-btn").addEventListener("click", function() {
        row.remove();
    });

    form.reset();
});

function goBack() {
    window.history.back();
}
