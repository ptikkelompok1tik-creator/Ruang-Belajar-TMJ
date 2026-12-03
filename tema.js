/* Dimuat di <head> agar tema terpasang sebelum halaman tampil. Tanpa pilihan tersimpan, ikut pengaturan perangkat. */
try {
  var tema = localStorage.getItem("rb-tema");
  if (tema) document.documentElement.dataset.theme = tema;
} catch (e) {}

/* Sembunyikan judul sebentar sampai dipecah per kata oleh anim.js (otomatis dilepas setelah 3 detik bila gagal). */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("anim");
  setTimeout(function () { document.documentElement.classList.remove("anim"); }, 3000);
}
