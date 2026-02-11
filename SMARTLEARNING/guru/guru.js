function lihatTugas() {
  const data = JSON.parse(localStorage.getItem("tugasSiswa")) || [];
  let html = "<h3>Tugas Siswa</h3>";

  if (data.length === 0) {
    html += "<p>Belum ada tugas.</p>";
  } else {
    data.forEach((t, i) => {
      html += `<p>${i + 1}. ${t.nama} - ${t.file}</p>`;
    });
  }

  document.getElementById("konten").innerHTML = html;
}

function lihatAbsen() {
  const data = JSON.parse(localStorage.getItem("absenSiswa")) || [];
  let html = "<h3>Rekap Absen</h3>";

  if (data.length === 0) {
    html += "<p>Belum ada data absen.</p>";
  } else {
    data.forEach((a, i) => {
      html += `<p>${i + 1}. ${a.nama} - ${a.status}</p>`;
    });
  }

  document.getElementById("konten").innerHTML = html;
}
