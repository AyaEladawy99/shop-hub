// signup and login forms validation script
const form = document.getElementById('form');
const firstnameInput = document.getElementById('firstname-input');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');
const repeatPasswordInput = document.getElementById('repeat-password-input');
const errorMessage = document.getElementById('error-message');

form.addEventListener('submit', (e) => {

    let errors = [];

    if(firstnameInput){

        errors = getSignupFormErrors(
            firstnameInput.value,
            emailInput.value,
            passwordInput.value,
            repeatPasswordInput.value
        );

        if(errors.length === 0){

           if(errors.length === 0){

            let savedEmail = localStorage.getItem('email');

           if(emailInput.value === savedEmail){

              errors.push("Email already exists!");
                 emailInput.parentElement.classList.add('incorrect');

    }
    else{

        localStorage.setItem('firstname', firstnameInput.value);
        localStorage.setItem('email', emailInput.value);
        localStorage.setItem('password', passwordInput.value);

        alert("Account created successfully!");

    }
}

            
        }

    }
    else{

        errors = getloginFormErrors(
            emailInput.value,
            passwordInput.value
        );

        if(errors.length === 0){

            let savedEmail = localStorage.getItem('email');
            let savedPassword = localStorage.getItem('password');

            if(emailInput.value !== savedEmail || passwordInput.value !== savedPassword){
                errors.push("Invalid email or password");
            }
            
        }
    }

    if(errors.length > 0){
        e.preventDefault();
        errorMessage.textContent = errors.join(", ");
    }
})

function getSignupFormErrors(firstname,email,password,repeatPassword){

    let errors = [];

    if(firstname === ""){
        errors.push("Firstname is required");
        firstnameInput.parentElement.classList.add('incorrect');
    }

    if(email === ""){
        errors.push("Email is required");
        emailInput.parentElement.classList.add('incorrect');
    }

    if(password === ""){
        errors.push("Password is required");
        passwordInput.parentElement.classList.add('incorrect');
    }

    if(repeatPassword === ""){
        errors.push("Please repeat your password");
        repeatPasswordInput.parentElement.classList.add('incorrect');
    }

    if(password.length < 8 && password !== ""){
        errors.push("Password must be at least 8 characters long");
        passwordInput.parentElement.classList.add('incorrect');
    }

    if(password !== repeatPassword && repeatPassword !== ""){
        errors.push("Passwords do not match");
        passwordInput.parentElement.classList.add("incorrect");
        repeatPasswordInput.parentElement.classList.add("incorrect");
    }

    return errors;
}

function getloginFormErrors(email,password){

    let errors = [];

    if(email === ""){
        errors.push("Email is required");
        emailInput.parentElement.classList.add('incorrect');
    }

    if(password === ""){
        errors.push("Password is required");
        passwordInput.parentElement.classList.add('incorrect');
    }

    return errors;
}

const allinput = [
    firstnameInput,
    emailInput,
    passwordInput,
    repeatPasswordInput
].filter(input => input !== null);

allinput.forEach(input => {

    input.addEventListener('input', () => {

        if(input.parentElement.classList.contains("incorrect")){
            input.parentElement.classList.remove("incorrect");
            errorMessage.innerText = '';
        }

    })

})
