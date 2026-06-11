/* Antitesa Coffeeshop Application Logic */

const menuData = [
    // Coffee
    { id: 1, name: "Coffee Signature", price: 18000, category: "coffee", desc: "Es Kopi Susu dengan gula aren premium dan secret cream." },
    { id: 2, name: "Coffee Latte", price: 20000, category: "coffee", desc: "espresso yang dicampur dengan susu hangat steamed milk, dan memiliki lapisan milk foam" },
    { id: 3, name: "Butterscoth sea salt", price: 25000, category: "coffee", desc: "espresso, susu creamy, sirup butterscotch (karamel dari mentega dan gula merah), serta sentuhan sea salt (garam laut)." },
    { id: 4, name: "Caramel Macchiato", price: 25000, category: "coffee", desc: "Espresso, steamed milk, dan saus karamel legit." },
    { id: 5, name: "Americano", price: 15000, category: "coffee", desc: "espresso yang ditambahkan air panas." },
    { id: 6, name: "BerryCano", price: 22000, category: "coffee", desc: "espresso yang ditambahkan air panas dipadu dengan sirup berry." },
    { id: 7, name: "BerryCano", price: 22000, category: "coffee", desc: "espresso yang ditambahkan air panas dipadu dengan sirup berry." },

    // Non-Coffee
    { id: 8, name: "Matcha Fusion", price: 28000, category: "non-coffee", desc: "Pure Matcha Jepang dengan susu segar." },
    { id: 9, name: "Red Velvet Latte", price: 26000, category: "non-coffee", desc: "Cita rasa Red Velvet cake dalam segelas latte hangat." },
    { id: 10, name: "Lychee Tea", price: 20000, category: "non-coffee", desc: "Teh hitam segar dengan buah leci asli." },

    // Snack
    { id: 11, name: "Platter ", price: 45000, category: "snack", desc: "Mix platter kentang, sosis, dan nugget ayam." },
    { id: 12, name: "Croissant Butter", price: 25000, category: "snack", desc: "Pastry renyah dengan aroma butter yang kuat." },
    { id: 13, name: "Brownies Fudgy", price: 18000, category: "snack", desc: "Potongan brownies coklat yang padat dan nyoklat banget." }
];

const app = {
    state: {
        cart: [],
        currentCategory: 'all',
        currentPage: 'home'
    },

    init: function () {
        this.renderMenu();
        this.updateCartUI();
        console.log("Antitesa Coffeeshop App Initialized");
    },

    // --- Navigation Logic ---
    navigate: function (pageId) {
        // Hide all sections
        document.querySelectorAll('section').forEach(sec => sec.style.display = 'none');

        // Remove active class from nav items
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));

        // Show target section
        const target = document.getElementById(pageId);
        if (target) {
            target.style.display = (pageId === 'home') ? 'flex' : 'block';
            // Specific style fix for home which is flex, others are block/grid container inside
            if (pageId === 'home') target.style.display = 'flex';
        }

        // Highlight Active Nav (simple string match)
        // Note: Navigate can be called from buttons, so finding the nav item might act differently.
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            if (item.innerText.toLowerCase() === pageId) item.classList.add('active');
        });

        window.scrollTo(0, 0);
    },

    // --- Menu Logic ---
    filterMenu: function (category) {
        this.state.currentCategory = category;

        // Update Filter Buttons UI
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.innerText.toLowerCase() === (category === 'all' ? 'all' : category)) { // Loose matching
                btn.classList.add('active');
            }
            // Specific fix for "Non-Coffee" text match
            if (category === 'non-coffee' && btn.innerText === 'Non-Coffee') btn.classList.add('active');
        });

        this.renderMenu();
    },

    renderMenu: function () {
        const grid = document.getElementById('menu-grid');
        grid.innerHTML = '';

        const filtered = this.state.currentCategory === 'all'
            ? menuData
            : menuData.filter(item => item.category === this.state.currentCategory);

        filtered.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            card.innerHTML = `
                <div class="card-body">
                    <div class="card-title">
                        <span>${item.name}</span>
                        <span class="card-price">Rp ${item.price.toLocaleString('id-ID')}</span>
                    </div>
                    <p class="card-desc">${item.desc}</p>
                    <button class="btn-add" onclick="app.addToCart(${item.id})">
                        <i class="fa fa-plus"></i> Tambah
                    </button>
                </div>
            `;
            grid.appendChild(card);
        });
    },

    // --- Cart Logic ---
    addToCart: function (id) {
        const item = menuData.find(i => i.id === id);
        if (!item) return;

        const existingItem = this.state.cart.find(i => i.id === id);

        if (existingItem) {
            existingItem.qty++;
        } else {
            this.state.cart.push({ ...item, qty: 1 });
        }

        this.updateCartUI();

        // Optional: Feedback logic
        // alert(`${item.name} masuk keranjang!`);
    },

    removeFromCart: function (id) {
        this.state.cart = this.state.cart.filter(i => i.id !== id);
        this.updateCartUI();
    },

    updateQty: function (id, change) {
        const item = this.state.cart.find(i => i.id === id);
        if (!item) return;

        item.qty += change;
        if (item.qty <= 0) {
            this.removeFromCart(id);
        } else {
            this.updateCartUI();
        }
    },

    updateCartUI: function () {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotalEl = document.getElementById('cart-total');
        const cartCountBadge = document.getElementById('cart-count');

        // Update Badge
        const totalQty = this.state.cart.reduce((acc, item) => acc + item.qty, 0);
        cartCountBadge.innerText = totalQty;

        // Calculate Total Price
        const totalPrice = this.state.cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
        cartTotalEl.innerText = `Rp ${totalPrice.toLocaleString('id-ID')}`;

        // Render Items
        if (this.state.cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align: center; color: #777; margin-top: 20px;">Keranjang kosong.</p>';
            return;
        }

        cartItemsContainer.innerHTML = '';
        this.state.cart.forEach(item => {
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <span style="color: var(--color-gold);">@ Rp ${item.price.toLocaleString('id-ID')}</span>
                </div>
                <div class="item-controls">
                    <button class="btn-sm" onclick="app.updateQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="btn-sm" onclick="app.updateQty(${item.id}, 1)">+</button>
                    <button class="btn-sm" style="background-color:var(--color-danger)" onclick="app.removeFromCart(${item.id})"><i class="fa fa-trash"></i></button>
                </div>
            `;
            cartItemsContainer.appendChild(el);
        });
    },

    // --- Order Submission ---
    submitOrder: function () {
        if (this.state.cart.length === 0) {
            alert("Keranjang pesanan masih kosong!");
            return;
        }

        const name = document.getElementById('cust-name').value;
        const wa = document.getElementById('cust-wa').value;
        const method = document.getElementById('cust-method').value;
        const notes = document.getElementById('cust-notes').value;

        if (!name || !wa) {
            alert("Mohon lengkapi Nama dan Nomor WhatsApp.");
            return;
        }

        // Construct Message
        let message = `*Halo Antitesa Coffeeshop! Saya mau pesan:*%0A%0A`;
        message += `Nama: ${name}%0A`;
        message += `WhatsApp: ${wa}%0A`;
        message += `Metode: ${method}%0A`;
        message += `Catatan: ${notes}%0A%0A`;
        message += `*Pesanan:*%0A`;

        let grandTotal = 0;
        this.state.cart.forEach(item => {
            const subtotal = item.price * item.qty;
            grandTotal += subtotal;
            message += `- ${item.name} (${item.qty}x) = Rp ${subtotal.toLocaleString('id-ID')}%0A`;
        });

        message += `%0A*Total: Rp ${grandTotal.toLocaleString('id-ID')}*`;

        console.log("Order Submitted:", { name, wa, method, notes, cart: this.state.cart });

        // Simulation Alert
        alert(`Terima kasih, ${name}! Pesanan anda akan dialihkan ke WhatsApp.\n\nTotal: Rp ${grandTotal.toLocaleString('id-ID')}`);

        // Clear Cart
        this.state.cart = [];
        this.updateCartUI();
        document.getElementById('cust-name').value = '';
        document.getElementById('cust-wa').value = '';
        document.getElementById('cust-notes').value = '';

        // Navigate Home
        this.navigate('home');
    }
};

// Initialize App on Load
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
