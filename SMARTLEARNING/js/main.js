const role = localStorage.getItem("role");

if (!role && location.pathname.includes("index.html")) {
  window.location.href = "login.html";
}

document.querySelectorAll(".guru-only").forEach(item => {
  if (role !== "guru") {
    item.style.display = "none";
  }
});
