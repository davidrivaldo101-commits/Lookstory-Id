/* ===== katalog.js: filter kategori + tambah ke keranjang ===== */
const tombolFilter = document.querySelectorAll('.chip');
const semuaKartu = document.querySelectorAll('.kartu');
const tombolTambah = document.querySelectorAll('.btn-tambah');
const info = document.getElementById('info');
// ---------- Filter ----------
tombolFilter.forEach(function (tombol) {
    tombol.addEventListener('click', function () {
        const pilihan = tombol.dataset.kategori;
        tombolFilter.forEach(function (t) { t.classList.remove('aktif'); });
        tombol.classList.add('aktif');
        semuaKartu.forEach(function (kartu) {
            if (pilihan === 'Semua' || kartu.dataset.kategori === pilihan) {
                kartu.classList.remove('sembunyi');
            } else {
                kartu.classList.add('sembunyi');
            }
        });
    });
});
// ---------- Tambah ke keranjang ----------
tombolTambah.forEach(function (tombol) {
    tombol.addEventListener('click', function () {
        const keranjang = ambilKeranjang(); // 1. baca dari localStorage
        keranjang.push({ // 2. tambah barang
            nama: tombol.dataset.nama,
            harga: Number(tombol.dataset.harga)
        });
        simpanKeranjang(keranjang); // 3. simpan lagi (badge ikut berubah)
        info.textContent = tombol.dataset.nama + ' ditambahkan ke keranjang.';
    });
});