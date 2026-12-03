// Login Modal Elements

const loginBtn = document.getElementById("loginBtn");

const loginModal = document.getElementById("loginModal");

const closeModal = document.getElementById("closeModal");

const loginForm = document.getElementById("loginForm");

const loginMessage = document.getElementById("loginMessage");


// Open Login Modal

loginBtn.addEventListener("click", function() {

    loginModal.style.display = "flex";

});


// Close Login Modal

closeModal.addEventListener("click", function() {

    loginModal.style.display = "none";

});


// Close when clicking outside the box

window.addEventListener("click", function(event) {

    if (event.target === loginModal) {

        loginModal.style.display = "none";

    }

});


// Login Form

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value;

    const password = document.getElementById("loginPassword").value;


    if (email.trim() === "" || password.trim() === "") {

        loginMessage.style.color = "red";

        loginMessage.textContent = "Please enter your login details.";

        return;

    }


    loginMessage.style.color = "green";

    loginMessage.textContent =
        "Login form submitted successfully!";

    console.log("Email:", email);

});