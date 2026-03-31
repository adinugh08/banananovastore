// Mengambil data keranjang dari penyimpanan browser (jika ada)
let cart = JSON.parse(localStorage.getItem('earth_cart')) || [];

function addToCart(name, price) {
    cart.push({ name, price });
    saveAndRefersh();
    alert(name + " ditambahkan ke keranjang!");
}

function removeItem(index) {
    cart.splice(index, 1);
    saveAndRefersh();
}

function saveAndRefersh() {
    localStorage.setItem('earth_cart', JSON.stringify(cart));
    updateUI();
}

function updateUI() {
    const countSpan = document.getElementById('cart-count');
    const itemsList = document.getElementById('cart-items-list');
    const totalSpan = document.getElementById('cart-total-price');

    // Update Angka Badge
    countSpan.innerText = cart.length;
    countSpan.style.display = cart.length > 0 ? 'flex' : 'none';

    // Update List Modal
    itemsList.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        itemsList.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>Rp ${item.price.toLocaleString()}</small>
                </div>
                <button onclick="removeItem(${index})">Hapus</button>
            </div>
        `;
    });

    totalSpan.innerText = "Rp " + total.toLocaleString();
}

function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.style.display = (modal.style.display === 'block') ? 'none' : 'block';
}

function checkout() {
    if (cart.length === 0) return alert("Keranjang masih kosong!");
    
    let pesan = "Halo Banananova Store, saya ingin memesan:\n";
    cart.forEach(item => pesan += "- " + item.name + " (Rp " + item.price.toLocaleString() + ")\n");
    
    const waLink = "https://wa.me/6282227183035?text=" + encodeURIComponent(pesan);
    window.open(waLink, '_blank');
}

// Jalankan update UI saat halaman dibuka pertama kali
updateUI();

// Tambahkan fungsi ini di dalam file cart.js Anda
function searchProduct() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.getElementsByClassName('product-card');

    for (let i = 0; i < cards.length; i++) {
        // Mengambil teks dari judul produk (<h3>) di dalam setiap card
        const title = cards[i].getElementsByTagName('h3')[0].innerText.toLowerCase();
        
        if (title.includes(input)) {
            cards[i].style.display = ""; // Tampilkan jika cocok
            cards[i].style.opacity = "1";
        } else {
            cards[i].style.display = "none"; // Sembunyikan jika tidak cocok
            cards[i].style.opacity = "0";
        }
    }
}
