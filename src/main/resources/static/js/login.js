
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const message = document.getElementById("message");
    const loginButton = document.getElementById("loginButton");

    if (!loginForm) return;

    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        message.textContent = "";
        loginButton.disabled = true;
        loginButton.textContent = "Signing in...";

        try {
            const response = await fetch("http://localhost:8080/api/students/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || result.error || "Login failed.");
            }

            const student = result.student || result;

            if (student.id != null) {
                localStorage.setItem("studentId", student.id);
            }

            if (student.fullName) {
                localStorage.setItem("studentName", student.fullName);
            }

            if (student.email) {
                localStorage.setItem("studentEmail", student.email);
            }

            if (student.department) {
                localStorage.setItem("studentDepartment", student.department);
            }

            message.textContent = "Login successful!";
            message.className = "message success";

            setTimeout(function () {
                window.location.href = "dashboard.html";
            }, 800);

        } catch (error) {
            message.textContent =
                error.message || "Cannot connect to the server.";
            message.className = "message error";
        } finally {
            loginButton.disabled = false;
            loginButton.textContent = "Sign In";
        }
    });
});
