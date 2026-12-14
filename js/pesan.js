/* ===== pesan.js: validasi form ===== */
const form = document.getElementById('formPesan');
const fNama = document.getElementById('fNama');
const fHp = document.getElementById('fHp');
const fPesan = document.getElementById('fPesan');
const eNama = document.getElementById('eNama');
const eHp = document.getElementById('eHp');
const ePesan = document.getElementById('ePesan');
const hasil = document.getElementById('hasil');
form.addEventListener('submit', function (event) {
    event.preventDefault();
    const nama = fNama.value.trim();
    const hp = fHp.value.trim();
    const pesan = fPesan.value.trim();
    let valid = true;
    eNama.textContent = ''; eHp.textContent = ''; ePesan.textContent = '';
    hasil.textContent = ''; hasil.className = 'alert';
    if (nama === '') {
        eNama.textContent = 'Nama wajib diisi.';
        valid = false;
    }
    if (!/^08[0-9]{8,11}$/.test(hp)) {
        eHp.textContent = 'Nomor HP harus diawali 08 dan 10-13 digit angka.';
        valid = false;
    }
    if (pesan.length < 10) {
        ePesan.textContent = 'Pesan minimal 10 karakter.';
        valid = false;
    }
    if (!valid) return;
    hasil.textContent = 'Terima kasih, ' + nama + '! Pesananmu sudah kami catat.';
    hasil.className = 'alert ok';
    form.reset();
});