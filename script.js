const MATERI = [
  { t: "Teknik Pomodoro", k: "Manajemen Waktu", d: "Belajar 25 menit, istirahat 5 menit agar fokus terjaga.", ok: 1 },
  { t: "Membuat Catatan Efektif", k: "Teknik Belajar", d: "Metode Cornell dan peta konsep untuk merangkum materi kuliah.", ok: 1 },
  { t: "Menyusun Jadwal Belajar", k: "Manajemen Waktu", d: "Cara membagi waktu antara kuliah, tugas, dan istirahat.", ok: 1 },
  { t: "Dasar Berpikir Algoritma", k: "Dasar TI", d: "Mengenal langkah berurutan untuk menyelesaikan masalah.", ok: 1 },
  { t: "Belajar dari Sumber Digital", k: "Dasar TI", d: "Memilih sumber belajar online seperti dari W3Schools.", ok: 0 },
  { t: "Persiapan Ujian", k: "Teknik Belajar", d: "Strategi mengulang materi menjelang UTS dan UAS.", ok: 0 },
];

const $ = (selector) => document.querySelector(selector);
const nav = $("nav");
const burger = $("#burger");

if (burger) {
  burger.onclick = () => {
    const isOpen = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(isOpen));
  };
}

document.querySelectorAll("nav a").forEach((link) => {
  const page = location.pathname.split("/").pop();
  if (link.getAttribute("href") === page || (!page && link.getAttribute("href") === "index.html")) {
    link.classList.add("on");
    link.setAttribute("aria-current", "page");
  }
});

const temaBtn = $("#tema");
if (temaBtn) {
  const root = document.documentElement;
  const isDark = () =>
    root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
  temaBtn.onclick = () => {
    const next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("rb-tema", next); } catch (e) {}
  };
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav && nav.classList.contains("open")) {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.focus();
  }
});

const list = $("#list");
if (list) {
  const q = $("#q");
  const f = $("#f");

  const draw = () => {
    const search = q.value.toLowerCase();
    const category = f.value;
    const result = MATERI.filter(
      (materi) =>
        (!category || materi.k === category) &&
        (materi.t + materi.d).toLowerCase().includes(search),
    );

    list.innerHTML = result.length
      ? result
          .map(
            (materi, n) =>
              `<div class="card${materi.ok ? "" : " off"}">
                <span class="no">${String(MATERI.indexOf(materi) + 1).padStart(2, "0")}</span>
                <span class="tag">${materi.k}</span>
                <h3>${materi.t}</h3>
                <p>${materi.d}</p>
              </div>`,
          )
          .join("")
      : '<p class="note">Materi tidak ditemukan.</p>';
  };

  q.oninput = draw;
  f.onchange = draw;
  draw();
}

const form = $("#kontak");
if (form) {
  form.onsubmit = (event) => {
    event.preventDefault();
    let ok = true;

    const check = (id, invalid, message) => {
      const el = $("#" + id);
      const hasError = invalid(el.value.trim());
      $("#e-" + id).textContent = hasError ? message : "";
      if (hasError) ok = false;
    };

    check("nama", (value) => value.length < 3, "Nama minimal 3 karakter.");
    check("email", (value) => !/^\S+@\S+\.\S+$/.test(value), "Format email belum benar.");
    check("pesan", (value) => value.length < 10, "Pesan minimal 10 karakter.");

    if (!ok) {
      $("#hasil").textContent = "";
      return;
    }

    const nama = $("#nama").value.trim();
    const email = $("#email").value.trim();
    const pesan = $("#pesan").value.trim();
    const subject = encodeURIComponent(`Pesan kontak dari ${nama}`);
    const body = encodeURIComponent(
      `Nama: ${nama}\nEmail: ${email}\n\nPesan:\n${pesan}`,
    );

    $("#hasil").textContent = "Membuka aplikasi email untuk mengirim pesan...";
    window.location.href =
      `mailto:ptik.kelompok1.tik@gmail.com?subject=${subject}&body=${body}`;
  };
}
