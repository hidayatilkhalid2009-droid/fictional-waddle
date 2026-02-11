function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  if (!user || !pass || !role) {
    alert("Lengkapi semua data!");
    return;
  }

  // simpan role
  localStorage.setItem("role", role);
  localStorage.setItem("user", user);

  window.location.href = "index.html";
}
