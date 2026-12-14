/* ===== keranjang.js: tampil, hapus satu barang, kosongkan ===== */
const daftar = document.getElementById('daftarKeranjang');
const totalEl = document.getElementById('total');
const btnKosong = document.getElementById('btnKosong');
function tampilKeranjang() {
    const keranjang = ambilKeranjang();
    daftar.innerHTML = '';
    let total = 0;
    if (keranjang.length === 0) {
        const kosong = document.createElement('li');
        kosong.textContent = 'Keranjang masih kosong.';
        daftar.appendChild(kosong);
    }
    keranjang.forEach(function (item, nomor) {
        const li = document.createElement('li');
        const teks = document.createElement('span');
        teks.textContent = item.nama + ' - ' + rupiah(item.harga);
        const hapus = document.createElement('button');
        hapus.type = 'button';
        hapus.className = 'btn-sm';
        hapus.textContent = 'Hapus';
        hapus.addEventListener('click', function () {
            keranjang.splice(nomor, 1); // buang 1 barang di urutan ini
            simpanKeranjang(keranjang);
            tampilKeranjang(); // gambar ulang
        });
        li.appendChild(teks);
        li.appendChild(hapus);
        daftar.appendChild(li);
        total += item.harga;
    });
    totalEl.textContent = 'Total: ' + rupiah(total);
}
btnKosong.addEventListener('click', function () {
    simpanKeranjang([]);
    tampilKeranjang();
});
tampilKeranjang();