/* ===== umum.js: dipakai SEMUA halaman (menu, keranjang, badge, footer) ===== */
// ---------- Menu HP ----------
const btnMenu = document.getElementById('btnMenu');
const menu = document.getElementById('menu');
btnMenu.addEventListener('click', function () {
    menu.classList.toggle('buka');
});
// ---------- Format rupiah ----------
function rupiah(angka) {
    return 'Rp ' + angka.toLocaleString('id-ID'); // 150000 -> Rp 150.000
}
// ---------- Keranjang disimpan di localStorage ----------
// localStorage = laci kecil di browser; isinya tetap ada saat pindah halaman.
// Isinya hanya boleh TEKS, jadi array diubah dengan JSON.stringify / JSON.parse.
function ambilKeranjang() {
    try {
        return JSON.parse(localStorage.getItem('keranjang')) || [];
    } catch (e) {
        return []; // data rusak atau storage ditolak
    }
}
function simpanKeranjang(keranjang) {
    try {
        localStorage.setItem('keranjang', JSON.stringify(keranjang));
    } catch (e) { /* abaikan jika browser menolak */ }
    updateBadge();
}
// ---------- Angka kecil di menu Keranjang ----------
function updateBadge() {
    document.getElementById('badge').textContent = ambilKeranjang().length;
}
updateBadge();
// ---------- Tahun otomatis di footer ----------
document.getElementById('tahun').textContent = new Date().getFullYear();