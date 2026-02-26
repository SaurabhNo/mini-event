const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const branchInput = document.getElementById("branch");
const agreeInput = document.getElementById("agree");
const message = document.getElementById("message");

const previewName = document.getElementById("previewName");
const previewEmail = document.getElementById("previewEmail");
const previewBranch = document.getElementById("previewBranch");

const form = document.getElementById("registrationForm");

// Live Preview
nameInput.addEventListener("input", () => {
    previewName.textContent = "Name: " + nameInput.value;
});

emailInput.addEventListener("input", () => {
    previewEmail.textContent = "Email: " + emailInput.value;
});

branchInput.addEventListener("change", () => {
    previewBranch.textContent = "Branch: " + branchInput.value;
});

// Validation
form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let agree = agreeInput.checked;

    if (name.length < 3) {
        message.style.color = "red";
        message.textContent = "Name must be at least 3 characters.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        message.style.color = "red";
        message.textContent = "Email is invalid.";
        return;
    }

    if (!agree) {
        message.style.color = "red";
        message.textContent = "You must agree to continue.";
        return;
    }

    message.style.color = "green";
    message.textContent = "Registered successfully!";

    form.reset();
    previewName.textContent = "";
    previewEmail.textContent = "";
    previewBranch.textContent = "";
});