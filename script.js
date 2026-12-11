
const form = document.getElementById("formDaftar");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const nim = document.getElementById("nim").value.trim();
  const email = document.getElementById("email").value.trim();
  const prodi = document.getElementById("prodi").value;
  const alasan = document.getElementById("alasan").value.trim();

  const notifikasi = document.getElementById("notifikasi");

  if (!nama || !nim || !email || !prodi || !alasan) {
    notifikasi.style.color = "red";
    notifikasi.textContent = "Semua kolom wajib diisi!";
    return;
  }

  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!polaEmail.test(email)) {
    notifikasi.style.color = "red";
    notifikasi.textContent = "Format email tidak valid!";
    return;
  }

  const pendaftar = {
    nama: nama,
    nim: nim,
    email: email,
    prodi: prodi,
    alasan: alasan
  };

  try {
    const data = JSON.parse(
      localStorage.getItem("dataPendaftar") || "[]"
    );

    data.push(pendaftar);

    localStorage.setItem(
      "dataPendaftar",
      JSON.stringify(data)
    );

    notifikasi.style.color = "green";
    notifikasi.textContent =
      "Pendaftaran berhasil! Terima kasih " + nama;

    form.reset();

  } catch (error) {
    notifikasi.style.color = "red";
    notifikasi.textContent = "Data gagal disimpan di browser.";
  }
});
