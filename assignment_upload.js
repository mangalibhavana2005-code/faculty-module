document.getElementById("assignmentForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let className = document.getElementById("classSelect").value;
    let subject = document.getElementById("subjectSelect").value;
    let title = document.getElementById("title").value;
    let dueDate = document.getElementById("dueDate").value;

    if (!className || !subject || !title || !dueDate) {
        alert("Please fill all required fields!");
        return;
    }

    let tableBody = document.querySelector("#assignmentTable tbody");

    let row = `
        <tr>
            <td>${className}</td>
            <td>${subject}</td>
            <td>${title}</td>
            <td>${dueDate}</td>
        </tr>
    `;

    tableBody.innerHTML += row;

    alert("Assignment Uploaded Successfully!");

    document.getElementById("assignmentForm").reset();
});
