
function signup() {
  const name = document.getElementById("username").value.trim();
  const email = document.getElementById("useremail").value.trim();
  const password = document.getElementById("userpassword").value;

  if (!name || !email || !password) {
    alert("Please fill all fields!");
    return;
  }

  if (localStorage.getItem("account_" + email)) {
    alert("Account already exists!");
    return;
  }

  const user = {
    name: name,
    email: email,
    password: password
  };

  localStorage.setItem("account_" + email, JSON.stringify(user));

  document.getElementById("login-message").textContent =
    "Account created successfully!";
}

function userLogin() {
  const email = document.getElementById("useremail").value.trim();
  const password = document.getElementById("userpassword").value;

  const savedUser = localStorage.getItem("account_" + email);

  if (!savedUser) {
    alert("Account not found!");
    return;
  }

  const user = JSON.parse(savedUser);

  if (user.password === password) {
    localStorage.setItem("loggedUser", email);

    document.getElementById("login-message").textContent =
      "Welcome " + user.name + "! Login successful.";
  } else {
    alert("Incorrect password!");
  }
}
