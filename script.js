// 1. Navbar Count Update (Har page par chalega)
updateCartCount();

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('userCart')) || [];
    // Count total items including quantities
    let totalCount = 0;
    cart.forEach(item => {
        totalCount += item.quantity || 1;
    });
    const countElement = document.getElementById('cart-count');
    if(countElement) countElement.innerText = totalCount;
}

// 2. Add to Cart Logic (Purchase Page)
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        const name = e.target.getAttribute('data-name');
        const price = e.target.getAttribute('data-price');

        let cart = JSON.parse(localStorage.getItem('userCart')) || [];

        // Check if item already exists in cart
        const existingItem = cart.find(item => item.name === name && item.price === price);

        if (existingItem) {
            // If exists, increase quantity
            existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
            // If new item, add with quantity 1
            cart.push({ name, price, quantity: 1 });
        }

        localStorage.setItem('userCart', JSON.stringify(cart));

        updateCartCount();
        alert(name + " added to cart! 🌸 (Quantity: " + (existingItem ? existingItem.quantity : 1) + ")");
    });
});

// 3. Cart Page Logic (Sirf cart.html par chalega)
if (window.location.pathname.includes('cart.html')) {
    const listDiv = document.getElementById('cart-items-list');
    const totalSpan = document.getElementById('cart-total-price');
    let cart = JSON.parse(localStorage.getItem('userCart')) || [];
    let total = 0;

    if(cart.length === 0) {
        listDiv.innerHTML = "<p class='text-center'>Your cart is empty!</p>";
    } else {
        cart.forEach((item, index) => {
            const qty = item.quantity || 1;
            const itemTotal = parseInt(item.price) * qty;
            total += itemTotal;

            listDiv.innerHTML += `
                <div class="d-flex justify-content-between align-items-center mb-2 cart-item">
                    <span class="item-name">${item.name}</span>
                    <div class="d-flex align-items-center gap-2">
                        <span class="badge bg-pink">x${qty}</span>
                        <span class="item-price">RS: ${itemTotal}</span>
                        <button class="btn-remove" onclick="removeFromCart(${index})" title="Remove">✕</button>
                    </div>
                </div>`;
        });
        totalSpan.innerText = total;
    }
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('userCart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('userCart', JSON.stringify(cart));
    location.reload();
}

function clearFullCart() {
    // 1. LocalStorage se cart ura dein
    localStorage.removeItem('userCart');

    // 2. Page reload karein taake zero nazar aye
    location.reload();
}