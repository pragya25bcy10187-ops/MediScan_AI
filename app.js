
/*
  MediScan AI - Frontend Prototype

  Demo account:
  Email: patient@mediscan.com
  Password: patient123

  This is a browser-only demonstration.
  It does not connect to a real hospital or database.
*/

const demoPatient = {
    email: "patient@mediscan.com",
    password: "patient123",
    name: "Aarav Sharma"
};

// Get HTML elements
const loginPage = document.getElementById("loginPage");
const dashboard = document.getElementById("dashboard");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const logoutBtn = document.getElementById("logoutBtn");

// LOGIN
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (
        email === demoPatient.email &&
        password === demoPatient.password
    ) {
        loginError.textContent = "";

        // Display patient dashboard
        loginPage.classList.add("hidden");
        dashboard.classList.remove("hidden");

        // Set patient name
        document.querySelectorAll(".patient-name").forEach(function(element) {
            element.textContent = demoPatient.name;
        });

        document.getElementById("headerName").textContent =
            demoPatient.name;

        // Open overview page
        openSection("overview");
    } else {
        loginError.textContent =
            "Incorrect email or password. Please try again.";
    }
});

// LOGOUT
logoutBtn.addEventListener("click", function() {
    dashboard.classList.add("hidden");
    loginPage.classList.remove("hidden");

    loginForm.reset();
    loginError.textContent = "";
});

// SIDEBAR NAVIGATION
const navigationButtons = document.querySelectorAll(".nav-btn");

navigationButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const sectionId = button.dataset.section;

        openSection(sectionId);

        navigationButtons.forEach(function(navButton) {
            navButton.classList.remove("active");
        });

        button.classList.add("active");
    });
});

// CHANGE DASHBOARD SECTION
function openSection(sectionId) {
    const sections = document.querySelectorAll(".page-section");

    sections.forEach(function(section) {
        section.classList.remove("active");
    });

    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active");
    }

    navigationButtons.forEach(function(button) {
        button.classList.toggle(
            "active",
            button.dataset.section === sectionId
        );
    });
}

// REPORT FILE SELECTION
const reportFile = document.getElementById("reportFile");

reportFile.addEventListener("change", function() {
    const file = reportFile.files[0];
    const fileName = document.getElementById("fileName");

    if (!file) {
        fileName.textContent = "No file selected.";
        return;
    }

    const allowedTypes = [
        "application/pdf",
        "image/png",
        "image/jpeg"
    ];

    if (!allowedTypes.includes(file.type)) {
        alert("Please select a PDF, PNG or JPG file.");
        reportFile.value = "";
        fileName.textContent = "No file selected.";
        return;
    }

    fileName.textContent = "Selected file: " + file.name;
});
