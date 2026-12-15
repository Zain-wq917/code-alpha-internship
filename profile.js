
const email = localStorage.getItem("loggedUser");

if (email) {
  const savedUser = localStorage.getItem("account_" + email);

  if (savedUser) {
    const user = JSON.parse(savedUser);

    document.getElementById("profile-name").textContent =
      "Name: " + user.name;

    document.getElementById("profile-email").textContent =
      "Email: " + user.email;
  }
}

function logout() {
  localStorage.removeItem("loggedUser");
  alert("You have logged out!");
  window.location.href = "login.html";
}
