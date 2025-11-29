$(document).ready(function () {
  const products = [
    { id: 1, name: "Premium Wireless Headphones", category: "Electronics", price: 299.99, rating: 4.8,
      description: "High-quality wireless headphones with noise cancellation.",
      image: "https://i5.walmartimages.com/asr/10a8093a-677d-4130-8b3d-f0c789ad688b.e1ab3b57db55e342fd5828f86eaaf748.jpeg" },
    { id: 2, name: "Smart Watch Pro", category: "Electronics", price: 399.99, rating: 4.6,
      description: "Advanced smartwatch with fitness tracking.",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop" },
    { id: 3, name: "Designer Sunglasses", category: "Fashion", price: 179.99, rating: 4.7,
      description: "Stylish UV protection sunglasses.",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=300&fit=crop" },
    { id: 4, name: "Leather Messenger Bag", category: "Accessories", price: 120.00, rating: 4.5,
      description: "Elegant and durable leather bag.",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop" },
    { id: 5, name: "Portable Bluetooth Speaker", category: "Electronics", price: 79.99, rating: 4.4,
      description: "Waterproof speaker with powerful sound.",
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop" },
    { id: 6, name: "Wireless Earbuds", category: "Electronics", price: 149.99, rating: 4.9,
      description: "Compact true-wireless earbuds with premium sound.",
      image: "https://m.media-amazon.com/images/I/61LlQRdDZ2L._SL1500_.jpg" },
    { id: 7, name: "Classic Leather Wallet", category: "Accessories", price: 89.99, rating: 4.6,
      description: "Handcrafted genuine leather with RFID protection.",
      image: "https://leathergallery.pk/wp-content/uploads/2023/04/IMG_7677-1024x1024.jpg" },
    { id: 8, name: "Running Sneakers", category: "Fashion", price: 129.99, rating: 4.7,
      description: "Lightweight and breathable for all-day comfort.",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop" },
    { id: 9, name: "Designer Jeans", category: "Fashion", price: 100.00, rating: 4.7,
      description: "Premium stretch denim with modern fit and comfort.",
      image: "https://dw.cartersstorefront.com/dw/image/v2/AAMK_PRD/on/demandware.static/-/Sites-carters_master_catalog/default/dw9d5fe5e0/productimages/3T324110.jpg?sw=470" }
  ];

  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  function addToCart(id) {
    const p = products.find(x => x.id === id);
    const existing = cart.find(x => x.id === id);
    if (existing) existing.quantity++;
    else cart.push({ ...p, quantity: 1 });
    saveCart();
    renderCart();
  }

  function renderCart() {
    const $items = $('#cart-items').empty();
    let total = 0, count = 0;
    if (!cart.length) {
      $items.append('<li class="list-group-item text-center py-4">Your cart is empty</li>');
    } else {
      cart.forEach(item => {
        const line = item.price * item.quantity;
        total += line; count += item.quantity;
        $items.append(`
          <li class="list-group-item d-flex justify-content-between align-items-center py-3">
            <div>
              <div class="fw-medium">${item.name}</div>
              <small class="text-muted">$${item.price} × ${item.quantity}</small>
            </div>
            <strong>$${line.toFixed(2)}</strong>
          </li>`);
      });
    }
    $('#cart-total').text(total.toFixed(2));
    $('#cart-count').text(count || '0');
  }

  function renderProducts(filter = 'All', term = '') {
    const $list = $('#product-list').empty();
    let filtered = products;
    if (filter !== 'All') filtered = filtered.filter(p => p.category === filter);
    if (term) filtered = filtered.filter(p => p.name.toLowerCase().includes(term.toLowerCase()) || p.description.toLowerCase().includes(term.toLowerCase()));

    filtered.forEach(p => {
      $list.append(`
        <div class="col-sm-6 col-lg-4 mb-4">
          <div class="product-card h-100">
            <img src="${p.image}" class="product-card-img" alt="${p.name}"
                 onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
            <div class="card-body-custom d-flex flex-column">
              <div class="product-category-rating">
                <span class="category-tag">${p.category}</span>
                <span class="product-rating">Rating ${p.rating}</span>
              </div>
              <h5 class="product-title">${p.name}</h5>
              <p class="product-description">${p.description}</p>
              <div class="product-footer mt-auto">
                <span class="product-price">$${p.price.toFixed(2)}</span>
                <button class="btn add-btn add-to-cart" data-id="${p.id}">Add</button>
              </div>
            </div>
          </div>
        </div>`);
    });
    $('#product-count-display').text(filtered.length);
  }

  // GENERATE UNIQUE ORDER ID
  function generateOrderId() {
    const now = new Date();
    const year = now.getFullYear();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `ORD-${year}-${random}`;
  }

  // SHOP PAGE ONLY
  if (window.location.pathname.includes('/shop')) {
    renderProducts();

    $(document).on('click', '.add-to-cart', function () {
      addToCart(parseInt($(this).data('id')));
    });

    $(document).on('input', '#global-search', function () {
      const term = $(this).val().toLowerCase();
      const filter = $('.btn-filter.active').data('category') || 'All';
      renderProducts(filter, term);
    });

    $(document).on('click', '.btn-filter', function () {
      $('.btn-filter').removeClass('active');
      $(this).addClass('active');
      const filter = $(this).data('category');
      const term = $('#global-search').val().toLowerCase();
      renderProducts(filter, term);
    });
  }

  // CHECKOUT PAGE — WITH ORDER ID
  if (document.getElementById('checkout-content')) {
    function renderCheckout() {
      const $container = $('#checkout-content');

      if (!cart.length) {
        $container.html(`
          <div class="text-center py-5">
            <h3>Your cart is empty</h3>
            <a href="/shop" class="btn btn-primary shop-now-btn mt-4 px-5 py-3">Continue Shopping</a>
          </div>`);
        return;
      }

      let itemsHtml = '';
      let total = 0;
      cart.forEach(item => {
        const lineTotal = item.price * item.quantity;
        total += lineTotal;
        itemsHtml += `
          <div class="d-flex justify-content-between align-items-center py-3 border-bottom">
            <span class="fw-medium">${item.name} × ${item.quantity}</span>
            <strong>$${lineTotal.toFixed(2)}</strong>
          </div>`;
      });

      const usStates = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming","District of Columbia"];
      const stateOptions = usStates.map(s => `<option>${s}</option>`).join('');

      $container.html(`
        <div class="row g-5">
          <div class="col-lg-7">
            <h3 class="mb-4">Shipping Address</h3>
            <form id="checkout-form">
              <div class="row g-3 mb-4">
                <div class="col-md-6"><input type="text" class="form-control" placeholder="First Name" required></div>
                <div class="col-md-6"><input type="text" class="form-control" placeholder="Last Name" required></div>
                <div class="col-12"><input type="email" class="form-control" placeholder="Email" required></div>
                <div class="col-12"><input type="text" class="form-control" placeholder="Address" required></div>
                <div class="col-md-5"><input type="text" class="form-control" placeholder="City" required></div>
                <div class="col-md-4">
                  <select class="form-select" required><option value="" disabled selected>Select State</option>${stateOptions}</select>
                </div>
                <div class="col-md-3"><input type="text" class="form-control" placeholder="ZIP" required></div>
              </div>

              <h4 class="mb-4">Payment Method</h4>
              <div class="payment-methods mb-4">
                <div class="payment-method-option active" data-method="credit-card"><strong>Credit/Debit Card</strong></div>
                <div class="payment-method-option" data-method="paypal"><strong>PayPal</strong></div>
                <div class="payment-method-option" data-method="apple-pay"><strong>Apple Pay</strong></div>
              </div>

              <div id="card-details" class="card-details show">
                <h5 class="mb-3">Credit Card Details</h5>
                <div class="row g-3">
                  <div class="col-12"><input type="text" class="form-control" id="card-number" placeholder="Card Number (first 10 digits)" maxlength="10" inputmode="numeric" required></div>
                  <div class="col-4"><input type="text" class="form-control" id="expiry-mm" placeholder="MM" maxlength="2" required></div>
                  <div class="col-4"><input type="text" class="form-control" id="expiry-yy" placeholder="YYYY" maxlength="4" required></div>
                  <div class="col-4"><input type="text" class="form-control" id="cvv" placeholder="CVV (3 digits)" maxlength="3" required></div>
                </div>
              </div>

              <button type="submit" class="btn btn-primary w-100 mt-5 py-4 fs-5 fw-bold rounded-pill shadow-lg" style="background: #7047eb; border: none;">
                Place Order – $${total.toFixed(2)}
              </button>
            </form>
          </div>

          <div class="col-lg-5">
            <div class="bg-light rounded-4 p-4 shadow-sm">
              <h4 class="mb-4">Order Summary</h4>
              ${itemsHtml}
              <hr class="my-4">
              <div class="d-flex justify-content-between align-items-center">
                <h4 class="mb-0 text-primary">Grand Total</h4>
                <h3 class="mb-0 text-primary">$${total.toFixed(2)}</h3>
              </div>
            </div>
          </div>
        </div>
      `);

      $('.payment-method-option').on('click', function() {
        $('.payment-method-option').removeClass('active');
        $(this).addClass('active');
        $('#card-details').toggleClass('show', $(this).data('method') === 'credit-card');
      });

      $('#card-number, #expiry-mm, #expiry-yy, #cvv').on('input', function() {
        this.value = this.value.replace(/\D/g, '').slice(0, this.maxLength || 999);
      });

      // ORDER SUCCESS WITH UNIQUE ORDER ID
      $('#checkout-form').on('submit', function(e) {
        e.preventDefault();
        const orderId = generateOrderId();

        $container.html(`
          <div class="text-center py-5">
            <h1 class="display-4 text-success mb-3">Order Placed Successfully!</h1>
            <div class="bg-light d-inline-block px-5 py-3 rounded-4 shadow-sm mb-4">
              <p class="mb-2 text-muted">Your Order ID:</p>
              <h2 class="display-6 fw-bold text-primary mb-0">${orderId}</h2>
            </div>
            <p class="lead mb-5">Thank you for shopping with ModernShop!</p>
            <a href="/shop" class="btn btn-primary shop-now-btn px-5 py-3">Continue Shopping</a>
          </div>
        `);

        cart = [];
        saveCart();
        renderCart();
      });
    }
    renderCheckout();
  }

  // Always update cart count on every page
  renderCart();
});