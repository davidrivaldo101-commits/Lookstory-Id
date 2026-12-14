/* ===== beranda.js: fitur sapa ===== */
const salam = document.getElementById('salam');
const inputNama = document.getElementById('inputNama');
const btnSapa = document.getElementById('btnSapa');
btnSapa.addEventListener('click', function () {
    const nama = inputNama.value.trim();
    if (nama === '') {
        salam.textContent = 'Nama belum diisi. Ketik namamu dulu ya.';
        return;
    }
    salam.textContent = 'Hallo, ' + nama + '! Selamat datang di LookStory.';
});