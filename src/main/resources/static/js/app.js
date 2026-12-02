
document.addEventListener("DOMContentLoaded", function () {
    // Highlight the current page in the navigation menu.
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll("nav a").forEach(function (link) {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });

    // Display the logged-in student's name wherever this element exists.
    const studentName = localStorage.getItem("studentName");

    document.querySelectorAll("[data-student-name]").forEach(function (element) {
        element.textContent = studentName || "Student";
    });
});
