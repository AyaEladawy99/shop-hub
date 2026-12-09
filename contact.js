const contactForm = document.getElementById("contact-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

const charCount = document.getElementById("char-count");
const formResult = document.getElementById("form-result");
const submitButton = document.getElementById("submit-btn");


function showError(input, errorId, message) {

    const errorElement = document.getElementById(errorId);

    input.classList.add("invalid");

    errorElement.textContent = message;
}


function clearError(input, errorId) {

    const errorElement = document.getElementById(errorId);

    input.classList.remove("invalid");

    errorElement.textContent = "";
}


function validateName() {

    const name = nameInput.value.trim();

    if (name.length === 0) {

        showError(
            nameInput,
            "name-error",
            "Please enter your full name."
        );

        return false;
    }

    if (name.length < 3) {

        showError(
            nameInput,
            "name-error",
            "Name must be at least 3 characters."
        );

        return false;
    }

    if (!/^[\p{L}\p{M}\s'-]+$/u.test(name)) {

        showError(
            nameInput,
            "name-error",
            "Please enter a valid name."
        );

        return false;
    }

    clearError(nameInput, "name-error");

    return true;
}


function validateEmail() {

    const email = emailInput.value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (email.length === 0) {

        showError(
            emailInput,
            "email-error",
            "Please enter your email address."
        );

        return false;
    }

    if (!emailPattern.test(email)) {

        showError(
            emailInput,
            "email-error",
            "Please enter a valid email address."
        );

        return false;
    }

    clearError(emailInput, "email-error");

    return true;
}


function validateSubject() {

    if (subjectInput.value === "") {

        showError(
            subjectInput,
            "subject-error",
            "Please select a subject."
        );

        return false;
    }

    clearError(subjectInput, "subject-error");

    return true;
}


function validateMessage() {

    const message = messageInput.value.trim();

    if (message.length === 0) {

        showError(
            messageInput,
            "message-error",
            "Please enter your message."
        );

        return false;
    }

    if (message.length < 10) {

        showError(
            messageInput,
            "message-error",
            "Message must be at least 10 characters."
        );

        return false;
    }

    if (message.length > 1000) {

        showError(
            messageInput,
            "message-error",
            "Message cannot exceed 1000 characters."
        );

        return false;
    }

    clearError(messageInput, "message-error");

    return true;
}


messageInput.addEventListener("input", function () {

    const currentLength = messageInput.value.length;

    charCount.textContent = currentLength + " / 1000";

    if (currentLength > 1000) {

        charCount.style.color = "#c34d4d";

    } else {

        charCount.style.color = "#999";
    }

    if (messageInput.value.trim().length >= 10) {

        clearError(messageInput, "message-error");
    }

});


nameInput.addEventListener("input", function () {

    clearError(nameInput, "name-error");

});

emailInput.addEventListener("input", function () {

    clearError(emailInput, "email-error");

});

subjectInput.addEventListener("change", function () {

    clearError(subjectInput, "subject-error");

});


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    formResult.textContent = "";
    formResult.className = "form-result";

    const isNameValid = validateName();

    const isEmailValid = validateEmail();

    const isSubjectValid = validateSubject();

    const isMessageValid = validateMessage();


    if (
        isNameValid &&
        isEmailValid &&
        isSubjectValid &&
        isMessageValid
    ) {

        formResult.textContent =
            "Your form has been validated successfully. Actual message delivery requires a connected service.";

        formResult.classList.add("success");

        contactForm.reset();

        charCount.textContent = "0 / 1000";

        charCount.style.color = "#999";

        submitButton.disabled = true;

        setTimeout(function () {

            submitButton.disabled = false;

        }, 2000);

    } else {

        formResult.textContent =
            "Please check the highlighted fields and try again.";

        formResult.classList.add("error");

    }

});

