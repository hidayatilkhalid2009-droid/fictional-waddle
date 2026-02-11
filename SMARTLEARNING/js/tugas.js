function kirimTugas() {
  const nama = document.getElementById("nama").value;
  const file = document.getElementById("file").value;

  const data = JSON.parse(localStorage.getItem("tugasSiswa")) || [];
  data.push({ nama, file });

  localStorage.setItem("tugasSiswa", JSON.stringify(data));
  alert("Tugas terkirim!");
}

