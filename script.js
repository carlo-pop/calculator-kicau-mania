function tambahAngka(angka) {
  document.getElementById("display").value += angka;
}

function hapus() {
  document.getElementById("display").value = "";
}

function hitungLuas() {
  let display = document.getElementById("display");
  let hasil = document.getElementById("hasil");
  let video = document.getElementById("gambar");

  if (display.value === "") {
    alert("Masukkan angka dulu!");
    return;
  }

  // 🔥 PLAY VIDEO + LOOP + SUARA
  video.currentTime = 4;
  video.loop = true;
  video.play().catch(() => {});
  video.classList.add("aktif");

  // ⏱️ DURASI LEBIH LAMA
  setTimeout(() => {
    let sisi = Number(display.value);
    let luas = sisi * sisi;

    hasil.innerText = "Luas persegi adalah: " + luas;

    hasil.classList.remove("show");
    void hasil.offsetWidth;
    hasil.classList.add("show");

    // 🔥 STOP VIDEO
    video.pause();
    video.currentTime = 0;
    video.loop = false;
    video.classList.remove("aktif");

    display.value = "";

  }, 4000); // ← sekarang 3 detik
}