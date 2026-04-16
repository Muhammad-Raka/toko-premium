function animasi(id, target) {
    let angka = 0
    let interval = setInterval(() => {
        angka += Math.ceil(target / 20);
        if (angka >= target) {
            angka = target;
            clearInterval(interval);
        }
        document.getElementById(id).innerText = angka.toLocaleString();
    }, 30);
}

// animasi saat halaman dibuka
window.onload = () => {
    animasi("userCount", 12541);
    animasi("transaksiCount", 78888);
    animasi("pesananCount", 78888);
};