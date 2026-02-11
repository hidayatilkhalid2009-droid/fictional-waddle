const KODE_GURU = "GURU123"; // ganti bebas

function loginGuru() {
  const input = document.getElementById("kodeGuru").value;

  if (input === KODE_GURU) {
    localStorage.setItem("role", "guru");
    alert("Login guru berhasil");
    window.location.href = "../guru/guru.html";
  } else {
    alert("Kode salah! Murid tidak boleh masuk.");
  }
}

// PROTEKSI HALAMAN GURU
function cekGuru() {
  const role = localStorage.getItem("role");
  if (role !== "guru") {
    alert("Akses ditolak! Halaman khusus guru.");
    window.location.href = "../index.html";
  }
}

// LOGOUT
function logoutGuru() {
  localStorage.removeItem("role");
  window.location.href = "../index.html";
}
