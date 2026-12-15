
const form = document.querySelector(".msg-box form");

const name = document.getElementById("user-name");
const email = document.getElementById("user-email");
const subject = document.getElementById("user-subject");
const message = document.getElementById("user-msg");

form.addEventListener("submit", function(e) {

    let isValid = true;

    if (name.value.trim() === "") {
        e.preventDefault();
        name.nextElementSibling.textContent = "Please enter your name";
        name.classList.add("invalid");
        isValid = false;
    }

    if (email.value.trim() === "") {
        e.preventDefault();
        email.nextElementSibling.textContent = "Please enter your email";
        email.classList.add("invalid");
        isValid = false;
    }

    if (subject.value.trim() === "") {
        e.preventDefault();
        subject.nextElementSibling.textContent = "Please enter your subject";
        subject.classList.add("invalid");
        isValid = false;
    }

    if (message.value.trim() === "") {
        e.preventDefault();
        message.nextElementSibling.textContent = "Please enter your message";
        message.classList.add("invalid");
        isValid = false;
    }

    if (isValid) {
        alert("Your form is ready to submit!");
    }

});


name.addEventListener("input", function() {
    name.nextElementSibling.textContent = "";
    name.classList.remove("invalid");
});

email.addEventListener("input", function() {
    email.nextElementSibling.textContent = "";
    email.classList.remove("invalid");
});

subject.addEventListener("input", function() {
    subject.nextElementSibling.textContent = "";
    subject.classList.remove("invalid");
});

message.addEventListener("input", function() {
    message.nextElementSibling.textContent = "";
    message.classList.remove("invalid");
});
