/*
 * DATA BANK SOAL
 *
 * Setiap materi ditulis:  ["Judul yang tampil di web", "nama-file-asli.ext"]
 * File diambil dari folder ppt/<id>/ (folder ppt harus sejajar dengan bank-soal.html).
 *
 * PENTING
 * - Nama file harus SAMA PERSIS dengan yang ada di folder, termasuk spasi,
 *   titik, garis bawah, huruf besar/kecil, dan ekstensinya (.pdf / .pptx).
 *   Di Windows Explorer ekstensi disembunyikan: aktifkan
 *   View > Show > File name extensions untuk melihatnya.
 * - Materi yang belum ada filenya: tulis ["Judul", ""] (tombol Unduh nonaktif).
 */

const m = (judul, extra = {}) => ({
  judul,
  dosen: "",
  semester: 1,
  tahun: 2026,
  kategori: "Materi",
  pengunggah: "",
  tanggal: "",
  berkas: [],
  ...extra,
});

const matkul = (id, nama, daftar) => ({
  id,
  nama,
  items: daftar.map(([judul, file]) => {
    if (!file) return m(judul);
    const ext = file.slice(file.lastIndexOf("."));
    const namaUnduh = judul.replace(/[\\/:*?"<>|]/g, "-") + ext;
    return m(judul, { berkas: [{ nama: namaUnduh, path: `ppt/${id}/${file}` }] });
  }),
});

const BANK_SOAL = [
  matkul("alpro", "Algoritma dan Pemrograman", [
    ["Algoritma", "Algoritma.pdf"],
    ["Flowchart", "Flowchart.pdf"],
    ["Logika Dasar", "Logika Dasar.pdf"],
    ["Struktur", "Struktur.pdf"],
    ["Input, Output, dan Operator", "Input Output Operator.pdf"],
    ["Selection (Percabangan)", "Selection.pdf"],
    ["Iteration (Perulangan)", "Iteration.pdf"],
    ["Subalgoritma", "Subalgoritma.pdf"],
  ]),

  matkul("matematika-diskrit", "Matematika Diskrit", [
    ["Logika Matematika 1", "1-_1_logika_matematika_tmj1a.pdf"],
    ["Logika Matematika 2", "1-_2_logika_matematika.pdf"],
    ["Himpunan", "1-_3_himpunan.pdf"],
    ["Aljabar Boolean", "1-12__aljabar_boolean.pdf"],
    ["Graf", "1-13__graf.pdf"],
    ["Lintasan", "1-14__lintasan.pdf"],
    ["Pohon", "1-15__pohon.pdf"],
  ]),

  matkul("pengantar-tik", "Pengantar Teknologi Informasi dan Komunikasi", [
    ["Konsep Dasar TIK", "1-materi_ptik_konsep_dasar_tik__1___2_.pdf"],
    ["Pertemuan 1", "1-pertemuan_1_pengantar_tik.pptx"],
    ["Pertemuan 2", "1-pertemuan_2_pengantar_tik.pptx"],
    ["Pertemuan 3", "1-pertemuan_3_pengantar_tik_new.pptx"],
    ["Pertemuan 4", "1-pertemuan_4_pengantar_tik_new.pptx"],
    ["Pertemuan 5", "1-pertemuan_5_pengantar_tik_new.pptx"],
    ["Pertemuan 6", "1-pertemuan_6_pengantar_tik_new.pptx"],
    ["Pertemuan 7", "1-pertemuan_7_pengantar_tik_new.pptx"],
    ["Pertemuan 9", "1-pertemuan_9_pengantar_tik_new.pptx"],
    ["Pertemuan 10", "1-pertemuan_10_pengantar_tik_new.pptx"],
    ["Pertemuan 11", "1-pertemuan_11_pengantar_tik_new.pptx"],
    ["Pertemuan 12", "1-pertemuan_12_pengantar_tik_new.pptx"],
  ]),

  matkul("piranti-komputer", "Piranti Komputer", [
    ["Dasar-Dasar Komputer", "1-dasar_dasar_komputer.pdf"],
  ]),

  matkul("sistem-operasi", "Sistem Operasi", [
    ["Konsep Sistem Komputer", "1 - Konsep Sistem Komputer.pdf"],
    ["Komponen Sistem Operasi dan Manajemen File", "3. Komponen Sistem Operasi dan Manajemen File.pdf"],
    ["Manajemen Proses dan Penjadwalan Proses", "5. Manajemen Proses dan Penjadwalan Proses.pdf"],
    ["Manajemen Memori dan Virtual Memori", "6. Manajemen Memori dan Virtual Memori.pdf"],
    ["Manajemen I/O", "12. Manajemen IO (1).pdf"],
    ["Sinkronisasi pada Sistem Operasi", "13. Sinkronisasi pada SO.pdf"],
  ]),
];
