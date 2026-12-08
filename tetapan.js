// Tampal pautan Web App Apps Script (berakhir dengan /exec) di antara tanda petik.
// Jika dibiarkan kosong, portal berjalan dalam mod demo (ID: guru1 atau pengawas1).
window.API_URL = 'https://script.google.com/macros/s/AKfycbwf7Nq74nkgp6ifGae_r3YYORMh8cHa6gkSWzEk-tWAtcNk8bXG0wwrDCDtor71x5qYHA/exec';
document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById('notaDemo'); if (n) n.hidden = !!window.API_URL; });
