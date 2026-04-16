
function bayar(){
    alert("Pembayaran berhasil! 🎉");
}

function bayar(){
    window.location.href = "konfir.html";
}

function toggleMode() {
    document.body.classList.toggle("light");
}

function cariProduk() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let nama = card.innerText.toLowerCase();
        card.style.display = nama.includes(input) ? "block" : "none";
    });
}

const tombol = document.getElementById("toggleDark");

tombol.onclick = function () {
    document.body.classList.toggle("dark");
};