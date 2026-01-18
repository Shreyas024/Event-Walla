// Track if coupon is applied
var isCouponApplied = false;

// Get cart from storage
function getCart() {
    var cart = localStorage.getItem('cart');
    if (cart) {
        return JSON.parse(cart);
    }
    return [];
}

// Save cart to storage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Display all cart items on the page
function displayCart() {
    var cart = getCart();
    var cartItemsContainer = document.getElementById('cartItems');
    
    cartItemsContainer.innerHTML = "";
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty. <a href="index.html">Browse events</a> to add items.</p>';
        document.getElementById("totalPrice").innerText = "0";
        document.getElementById("finalPrice").innerText = "0";
        return;
    }
    
    for (let i = 0; i < cart.length; i++) {
        var item = cart[i];
        
        var cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = 
            '<div class="cart-item-header">' +
                '<div class="cart-item-name">' + item.name + '</div>' +
                '<button class="remove-btn" onclick="removeFromCart(' + i + ')">Remove</button>' +
            '</div>' +
            '<div class="cart-item-details">' +
                '<p><strong>Category:</strong> ' + item.category + '</p>' +
                '<p><strong>Date:</strong> ' + item.date + '</p>' +
                '<p><strong>Location:</strong> ' + item.location + '</p>' +
                '<p class="cart-item-price" data-price="' + item.price + '"><strong>Price:</strong> ₹' + item.price + '</p>' +
            '</div>';
        
        cartItemsContainer.appendChild(cartItem);
    }
    
    calculateTotal();
}

// Calculate total cost by adding all prices
function calculateTotal() {
    let total = 0;
    let priceElements = document.getElementsByClassName("cart-item-price");

    for (let i = 0; i < priceElements.length; i++) {
        let price = parseInt(priceElements[i].getAttribute("data-price"));
        total = total + price;
    }

    document.getElementById("totalPrice").innerText = total;
    
    // Calculate discount and final price if coupon is applied
    if (isCouponApplied) {
        let discount = total * 0.1;
        let finalTotal = total - discount;
        
        document.getElementById("discountSection").style.display = "block";
        document.getElementById("discountAmount").innerText = discount.toFixed(0);
        document.getElementById("finalPrice").innerText = finalTotal.toFixed(0);
    } else {
        document.getElementById("discountSection").style.display = "none";
        document.getElementById("finalPrice").innerText = total;
    }
}

// Apply coupon code
function applyCoupon() {
    let couponCode = document.getElementById("couponCode").value;
    let couponMessage = document.getElementById("couponMessage");
    
    if (couponCode === "EVENTFIRST") {
        isCouponApplied = true;
        couponMessage.innerText = "Coupon applied! You got 10% discount.";
        couponMessage.style.color = "#50c878";
        calculateTotal();
    } else {
        isCouponApplied = false;
        couponMessage.innerText = "Invalid coupon code. Please try again.";
        couponMessage.style.color = "#ff6b6b";
        calculateTotal();
    }
}

// Remove item from cart
function removeFromCart(index) {
    var cart = getCart();
    
    if (index >= 0 && index < cart.length) {
        var removedItem = cart[index];
        cart.splice(index, 1);
        saveCart(cart);
        displayCart();
        alert(removedItem.name + " has been removed from your cart.");
    }
}

// Clear entire cart
function clearCart() {
    if (confirm("Are you sure you want to clear your entire cart?")) {
        localStorage.removeItem('cart');
        displayCart();
        alert("Cart has been cleared!");
    }
}

// Checkout and complete booking
function checkout() {
    var cart = getCart();
    
    if (cart.length === 0) {
        alert("Your cart is empty! Please add events to your cart first.");
        return;
    }
    
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].price;
    }
    
    // Apply discount if coupon is used
    let finalTotal = total;
    if (isCouponApplied) {
        let discount = total * 0.1;
        finalTotal = total - discount;
    }
    
    alert("Thank you for your booking!\n\nTotal amount: ₹" + finalTotal + "\n\nYour booking has been confirmed. You will receive a confirmation email shortly.");
    
    localStorage.removeItem('cart');
    isCouponApplied = false;
    document.getElementById("couponCode").value = "";
    document.getElementById("couponMessage").innerText = "";
    displayCart();
}

// Display cart when page loads
window.onload = function() {
    displayCart();
};
