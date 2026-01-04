function signup() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (users[user]) {
    alert("User already exists");
    return;
  }

  users[user] = pass;
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration successful");
  window.location.href = "login.html";
}

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (users[user] === pass) {
    localStorage.setItem("currentUser", user);
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid credentials");
  }
}