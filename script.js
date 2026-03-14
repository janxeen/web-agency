// ===============================
// ALERT BUTTON (Home Page)
// ===============================

const welcomeBtn = document.getElementById("welcomeBtn");

if (welcomeBtn) {
    welcomeBtn.addEventListener("click", function () {
        alert("Welcome to JC PixelCraft Web Studio!");
    });
}

// ===============================
// SHOW / HIDE COMPANY INFO
// ===============================

const toggleBtn = document.getElementById("toggleInfo");
const companyInfo = document.getElementById("companyInfo");

if (toggleBtn && companyInfo) {
    toggleBtn.addEventListener("click", function () {
        if (companyInfo.style.display === "none") {
            companyInfo.style.display = "block";
        } else {
            companyInfo.style.display = "none";
        }
    });
}

// ===============================
// SIMPLE FORM VALIDATION
// ===============================

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (event) {

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all required fields.");
            event.preventDefault(); // stop form submission
        } else {
            alert("Thank you! Your message has been submitted.");
        }
    });
}