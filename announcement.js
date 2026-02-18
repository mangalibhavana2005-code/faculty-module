function sendAnnouncement() {
    let className = document.getElementById("classSelect").value;
    let message = document.getElementById("message").value;

    if (className === "" || message === "") {
        alert("Please select class and enter message!");
        return;
    }

    let table = document.getElementById("announcementTable");
    let row = table.insertRow(-1);

    let classCell = row.insertCell(0);
    let messageCell = row.insertCell(1);
    let dateCell = row.insertCell(2);

    classCell.innerHTML = className;
    messageCell.innerHTML = message;
    dateCell.innerHTML = new Date().toLocaleDateString();

    alert("Announcement Sent Successfully!");

    // Clear fields
    document.getElementById("classSelect").value = "";
    document.getElementById("message").value = "";
}

function goBack() {
    window.history.back();
}
