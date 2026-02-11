function kirimAbsen(status) {
  const nama = document.getElementById("nama").value;

  const data = JSON.parse(localStorage.getItem("absenSiswa")) || [];
  data.push({ nama, status });

  localStorage.setItem("absenSiswa", JSON.stringify(data));
  alert("Absen tersimpan!");
}
