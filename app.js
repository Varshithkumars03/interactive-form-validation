const form = document.getElementById("form");

form.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("fullname").value.trim();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value.trim();

let status = document.getElementById("status");

if(name === "" || email === "" || password === ""){

status.textContent = "Please complete all fields.";
status.style.color = "red";
return;

}

if(password.length < 6){

status.textContent = "Password should contain at least 6 characters.";
status.style.color = "red";
return;

}

status.textContent = "Registration successful!";
status.style.color = "green";

form.reset();

});