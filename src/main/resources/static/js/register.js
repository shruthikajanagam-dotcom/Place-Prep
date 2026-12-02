
document.addEventListener("DOMContentLoaded", function () {
    const registerForm = document.getElementById("registerForm");

    if (!registerForm) return;

    const message = document.getElementById("message");
    const registerButton = document.getElementById("registerButton");

    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const department = document.getElementById("department").value;
        const graduationYear = Number(
            document.getElementById("graduationYear").value
        );
        const cgpa = Number(document.getElementById("cgpa").value);
        const password = document.getElementById("password").value;
        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            message.className = "message error";
            return;
        }

        if (cgpa < 0 || cgpa > 10) {
            message.textContent = "CGPA must be between 0 and 10.";
            message.className = "message error";
            return;
        }

        const student = {
            fullName,
            email,
            phone,
            department,
            graduationYear,
            cgpa,
            password
        };

        registerButton.disabled = true;
        registerButton.textContent = "Creating account...";
        message.textContent = "";

        try {
            const response = await fetch(
                "http://localhost:8080/api/students/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(student)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || result.error || "Registration failed."
                );
            }

            message.textContent =
                "Registration successful! Redirecting to login...";
            message.className = "message success";

            registerForm.reset();

            setTimeout(function () {
                window.location.href = "index.html";
            }, 1500);

        } catch (error) {
            message.textContent =
                error.message || "Cannot connect to the server.";
            message.className = "message error";
        } finally {
            registerButton.disabled = false;
            registerButton.textContent = "Create Account";
        }
    });
});
