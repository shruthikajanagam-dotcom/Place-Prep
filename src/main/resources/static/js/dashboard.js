
document.addEventListener("DOMContentLoaded", function () {
    const studentName = localStorage.getItem("studentName") || "Student";
    const studentEmail = localStorage.getItem("studentEmail") || "Not available";
    const studentDepartment =
        localStorage.getItem("studentDepartment") || "Not available";

    const welcomeName = document.getElementById("welcomeName");
    const welcomeHeading = document.getElementById("welcomeHeading");
    const studentInitials = document.getElementById("studentInitials");
    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");
    const profileDepartment = document.getElementById("profileDepartment");

    if (welcomeName) welcomeName.textContent = studentName;

    if (welcomeHeading) {
        welcomeHeading.textContent = "Welcome, " + studentName + "!";
    }

    const initials = studentName
        .trim()
        .split(/\s+/)
        .map(function (part) {
            return part.charAt(0);
        })
        .join("")
        .substring(0, 2)
        .toUpperCase();

    if (studentInitials) {
        studentInitials.textContent = initials || "S";
    }

    if (profileName) profileName.textContent = studentName;
    if (profileEmail) profileEmail.textContent = studentEmail;
    if (profileDepartment) profileDepartment.textContent = studentDepartment;

    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            localStorage.removeItem("studentId");
            localStorage.removeItem("studentName");
            localStorage.removeItem("studentEmail");
            localStorage.removeItem("studentDepartment");

            window.location.href = "index.html";
        });
    }
});
