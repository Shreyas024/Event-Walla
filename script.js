// Search and filter events based on city and category
function searchEvents() {
    var city = document.getElementById("city").value.toLowerCase();
    var category = document.getElementById("categorySelect").value;
    var eventCards = document.querySelectorAll('.event-card');
    
    for (let i = 0; i < eventCards.length; i++) {
        var cardCategory = eventCards[i].getAttribute('data-category');
        var locationText = eventCards[i].querySelector('.event-details p:nth-child(2)').textContent.toLowerCase();
        
        var categoryMatch = (category === "all") || (cardCategory === category);
        var cityMatch = (city === "") || locationText.includes(city);
        
        if (categoryMatch && cityMatch) {
            eventCards[i].style.display = "";
        } else {
            eventCards[i].style.display = "none";
        }
    }
}

// Get cart from browser storage
function getCart() {
    var cart = localStorage.getItem('cart');
    if (cart) {
        return JSON.parse(cart);
    }
    return [];
}

// Add event to cart
function addToCart(name, category, date, location, price) {
    var cart = getCart();
    
    // Check if event is already in cart
    var alreadyInCart = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            alreadyInCart = true;
            break;
        }
    }
    
    if (alreadyInCart) {
        alert("This event is already in your cart!");
        return;
    }
    
    var event = {
        name: name,
        category: category,
        date: date,
        location: location,
        price: price
    };
    
    cart.push(event);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert("Event added to cart!");
}

// Update cart count in header
function updateCartCount() {
    var cart = getCart();
    var cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.innerText = cart.length;
    }
}

// Handle contact form submission
function submitContact(event) {
    event.preventDefault();
    alert("Thank you for your message! We will get back to you soon.");
    document.getElementById("contactName").value = "";
    document.getElementById("contactEmail").value = "";
    document.getElementById("contactMessage").value = "";
}

// Save feedback to text file
function saveFeedback() {
    let feedback = document.getElementById("feedback").value;

    if (feedback.trim() === "") {
        alert("Please enter feedback");
        return;
    }

    let blob = new Blob([feedback], { type: "text/plain" });
    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "feedback.txt";
    link.click();

    var successElement = document.getElementById("success");
    if (successElement) {
        successElement.style.display = "block";
    }
}

// Update cart count when page loads
window.onload = function() {
    updateCartCount();
};
