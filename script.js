const menuData = [
    {
        id: 1,
        name: "Caesar Salad",
        category: "appetizers",
        price: 12.99,
        emoji: "🥗",
        badges: ["vegan", "gluten-free"],
        rating: 4.5,
        reviews: 127,
        description: "Fresh romaine lettuce with classic Caesar dressing",
        ingredients: ["Romaine lettuce", "Croutons", "Parmesan cheese", "Caesar dressing", "Lemon"],
        allergens: ["Dairy", "Gluten"],
        userReviews: [
            { name: "Aashutosh Sharma", rating: 5, text: "Best Caesar salad in town! Super fresh!" },
            { name: "Aditya Saini", rating: 4, text: "Great taste, portions could be bigger" }
        ]
    },
    {
        id: 2,
        name: "Buffalo Wings",
        category: "appetizers",
        price: 14.99,
        emoji: "🍗",
        badges: ["spicy"],
        rating: 4.8,
        reviews: 203,
        description: "Crispy chicken wings tossed in spicy buffalo sauce",
        ingredients: ["Chicken wings", "Buffalo sauce", "Celery", "Blue cheese dip"],
        allergens: ["Dairy"],
        userReviews: [
            { name: "Ajay Singh", rating: 5, text: "So spicy and delicious! Love them!" },
            { name: "Rahul Sharma", rating: 5, text: "Perfect level of heat 🔥" }
        ]
    },
    {
        id: 3,
        name: "Bruschetta",
        category: "appetizers",
        price: 10.99,
        emoji: "🍞",
        badges: ["vegan"],
        rating: 4.3,
        reviews: 89,
        description: "Toasted bread topped with fresh tomatoes and basil",
        ingredients: ["Baguette", "Tomatoes", "Basil", "Garlic", "Olive oil"],
        allergens: ["Gluten"],
        userReviews: [
            { name: "Vishal Chhipa", rating: 4, text: "Fresh and tasty!" }
        ]
    },
    {
        id: 4,
        name: "Mozzarella Sticks",
        category: "appetizers",
        price: 11.99,
        emoji: "🧀",
        badges: [],
        rating: 4.6,
        reviews: 156,
        description: "Crispy fried mozzarella with marinara sauce",
        ingredients: ["Mozzarella cheese", "Breadcrumbs", "Marinara sauce"],
        allergens: ["Dairy", "Gluten"],
        userReviews: [
            { name: "Aashutosh Sharma", rating: 5, text: "Cheesy perfection!" }
        ]
    },
    {
        id: 5,
        name: "Spring Rolls",
        category: "appetizers",
        price: 9.99,
        emoji: "🌯",
        badges: ["vegan"],
        rating: 4.4,
        reviews: 92,
        description: "Fresh vegetable spring rolls with sweet chili sauce",
        ingredients: ["Rice paper", "Vegetables", "Vermicelli", "Sweet chili sauce"],
        allergens: [],
        userReviews: [
            { name: "Aditya Saini", rating: 4, text: "Light and refreshing!" }
        ]
    },
    {
        id: 6,
        name: "Classic Burger",
        category: "mains",
        price: 16.99,
        emoji: "🍔",
        badges: [],
        rating: 4.9,
        reviews: 342,
        description: "Juicy beef patty with all the fixings",
        ingredients: ["Beef patty", "Lettuce", "Tomato", "Onion", "Cheese", "Pickle", "Brioche bun"],
        allergens: ["Gluten", "Dairy"],
        userReviews: [
            { name: "Ajay Singh", rating: 5, text: "Best burger I've ever had!" },
            { name: "Rahul Sharma", rating: 5, text: "Perfectly cooked, amazing flavor!" }
        ]
    },
    {
        id: 7,
        name: "Pepperoni Pizza",
        category: "mains",
        price: 18.99,
        emoji: "🍕",
        badges: ["spicy"],
        rating: 4.7,
        reviews: 289,
        description: "Classic pepperoni pizza with mozzarella",
        ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Pepperoni"],
        allergens: ["Gluten", "Dairy"],
        userReviews: [
            { name: "Vishal Chhipa", rating: 5, text: "Thin crust perfection!" }
        ]
    },
    {
        id: 8,
        name: "Grilled Salmon",
        category: "mains",
        price: 24.99,
        emoji: "🐟",
        badges: ["gluten-free"],
        rating: 4.8,
        reviews: 167,
        description: "Fresh salmon fillet with lemon butter sauce",
        ingredients: ["Salmon", "Lemon", "Butter", "Herbs", "Vegetables"],
        allergens: ["Fish", "Dairy"],
        userReviews: [
            { name: "Aashutosh Sharma", rating: 5, text: "Cooked to perfection!" }
        ]
    },
    {
        id: 9,
        name: "Pasta Carbonara",
        category: "mains",
        price: 17.99,
        emoji: "🍝",
        badges: [],
        rating: 4.6,
        reviews: 198,
        description: "Creamy pasta with bacon and parmesan",
        ingredients: ["Pasta", "Bacon", "Eggs", "Parmesan", "Black pepper"],
        allergens: ["Gluten", "Dairy", "Eggs"],
        userReviews: [
            { name: "Aditya Saini", rating: 5, text: "Authentic Italian taste!" }
        ]
    },
    {
        id: 10,
        name: "Veggie Bowl",
        category: "mains",
        price: 15.99,
        emoji: "🥙",
        badges: ["vegan", "gluten-free"],
        rating: 4.5,
        reviews: 143,
        description: "Healthy bowl with quinoa and roasted vegetables",
        ingredients: ["Quinoa", "Roasted vegetables", "Chickpeas", "Tahini", "Greens"],
        allergens: [],
        userReviews: [
            { name: "Ajay Singh", rating: 4, text: "Healthy and delicious!" }
        ]
    },
    {
        id: 11,
        name: "Chicken Tacos",
        category: "mains",
        price: 14.99,
        emoji: "🌮",
        badges: ["spicy"],
        rating: 4.7,
        reviews: 221,
        description: "Spicy chicken tacos with fresh salsa",
        ingredients: ["Chicken", "Tortillas", "Salsa", "Avocado", "Lime", "Cilantro"],
        allergens: ["Gluten"],
        userReviews: [
            { name: "Rahul Sharma", rating: 5, text: "Tastes like home! 🌮" }
        ]
    },
    {
        id: 12,
        name: "Steak & Fries",
        category: "mains",
        price: 28.99,
        emoji: "🥩",
        badges: ["gluten-free"],
        rating: 4.9,
        reviews: 267,
        description: "Premium ribeye steak with crispy fries",
        ingredients: ["Ribeye steak", "Potatoes", "Garlic butter", "Rosemary"],
        allergens: ["Dairy"],
        userReviews: [
            { name: "Vishal Chhipa", rating: 5, text: "Cooked exactly as ordered!" }
        ]
    },
    {
        id: 13,
        name: "Chocolate Cake",
        category: "desserts",
        price: 8.99,
        emoji: "🍰",
        badges: [],
        rating: 4.8,
        reviews: 312,
        description: "Rich chocolate layer cake with ganache",
        ingredients: ["Chocolate", "Flour", "Eggs", "Sugar", "Butter", "Cocoa"],
        allergens: ["Gluten", "Dairy", "Eggs"],
        userReviews: [
            { name: "Aashutosh Sharma", rating: 5, text: "Heaven in every bite!" },
            { name: "Aditya Saini", rating: 5, text: "Best chocolate cake ever!" }
        ]
    },
    {
        id: 14,
        name: "Ice Cream Sundae",
        category: "desserts",
        price: 7.99,
        emoji: "🍨",
        badges: ["gluten-free"],
        rating: 4.6,
        reviews: 189,
        description: "Classic vanilla ice cream with toppings",
        ingredients: ["Vanilla ice cream", "Chocolate sauce", "Whipped cream", "Cherry", "Nuts"],
        allergens: ["Dairy", "Nuts"],
        userReviews: [
            { name: "Ajay Singh", rating: 5, text: "Perfect treat!" }
        ]
    },
    {
        id: 15,
        name: "Apple Pie",
        category: "desserts",
        price: 9.99,
        emoji: "🥧",
        badges: [],
        rating: 4.7,
        reviews: 156,
        description: "Homemade apple pie with cinnamon",
        ingredients: ["Apples", "Pie crust", "Cinnamon", "Sugar", "Butter"],
        allergens: ["Gluten", "Dairy"],
        userReviews: [
            { name: "Rahul Sharma", rating: 5, text: "Just like grandma's!" }
        ]
    },
    {
        id: 16,
        name: "Tiramisu",
        category: "desserts",
        price: 10.99,
        emoji: "🍮",
        badges: [],
        rating: 4.9,
        reviews: 234,
        description: "Classic Italian coffee-flavored dessert",
        ingredients: ["Ladyfingers", "Mascarpone", "Coffee", "Cocoa", "Eggs"],
        allergens: ["Gluten", "Dairy", "Eggs"],
        userReviews: [
            { name: "Vishal Chhipa", rating: 5, text: "Authentic and amazing!" }
        ]
    },
    {
        id: 17,
        name: "Fruit Salad",
        category: "desserts",
        price: 6.99,
        emoji: "🍓",
        badges: ["vegan", "gluten-free"],
        rating: 4.4,
        reviews: 98,
        description: "Fresh seasonal fruits with mint",
        ingredients: ["Strawberries", "Blueberries", "Melon", "Grapes", "Mint"],
        allergens: [],
        userReviews: [
            { name: "Aashutosh Sharma", rating: 4, text: "Fresh and healthy!" }
        ]
    },
    {
        id: 18,
        name: "Iced Coffee",
        category: "drinks",
        price: 4.99,
        emoji: "☕",
        badges: ["vegan"],
        rating: 4.5,
        reviews: 267,
        description: "Cold brew coffee over ice",
        ingredients: ["Coffee", "Ice", "Milk (optional)", "Sugar syrup"],
        allergens: [],
        userReviews: [
            { name: "Aditya Saini", rating: 5, text: "Perfect pick-me-up!" }
        ]
    },
    {
        id: 19,
        name: "Fresh Smoothie",
        category: "drinks",
        price: 6.99,
        emoji: "🥤",
        badges: ["vegan", "gluten-free"],
        rating: 4.7,
        reviews: 178,
        description: "Blended fresh fruits and greens",
        ingredients: ["Banana", "Berries", "Spinach", "Almond milk", "Honey"],
        allergens: [],
        userReviews: [
            { name: "Ajay Singh", rating: 5, text: "So refreshing!" }
        ]
    },
    {
        id: 20,
        name: "Mojito Mocktail",
        category: "drinks",
        price: 7.99,
        emoji: "🍹",
        badges: ["vegan", "gluten-free"],
        rating: 4.6,
        reviews: 145,
        description: "Refreshing mint and lime mocktail",
        ingredients: ["Lime", "Mint", "Soda water", "Sugar", "Ice"],
        allergens: [],
        userReviews: [
            { name: "Rahul Sharma", rating: 5, text: "Super refreshing!" }
        ]
    },
    {
        id: 21,
        name: "Hot Chocolate",
        category: "drinks",
        price: 5.99,
        emoji: "☕",
        badges: [],
        rating: 4.8,
        reviews: 198,
        description: "Rich hot chocolate with marshmallows",
        ingredients: ["Chocolate", "Milk", "Marshmallows", "Whipped cream"],
        allergens: ["Dairy"],
        userReviews: [
            { name: "Vishal Chhipa", rating: 5, text: "Cozy perfection!" }
        ]
    },
    {
        id: 22,
        name: "Lemonade",
        category: "drinks",
        price: 3.99,
        emoji: "🍋",
        badges: ["vegan", "gluten-free"],
        rating: 4.5,
        reviews: 167,
        description: "Freshly squeezed lemon juice",
        ingredients: ["Lemons", "Water", "Sugar", "Ice", "Mint"],
        allergens: [],
        userReviews: [
            { name: "Aashutosh Sharma", rating: 4, text: "Perfect for summer!" }
        ]
    },
    {
        id: 23,
        name: "Milkshake",
        category: "drinks",
        price: 6.99,
        emoji: "🥛",
        badges: [],
        rating: 4.7,
        reviews: 223,
        description: "Thick and creamy vanilla milkshake",
        ingredients: ["Ice cream", "Milk", "Vanilla", "Whipped cream"],
        allergens: ["Dairy"],
        userReviews: [
            { name: "Aditya Saini", rating: 5, text: "So thick and creamy!" }
        ]
    }
];

let cart = [];
let activeCategory = 'all';
let activeDietaryFilters = [];

function renderMenu() {
    const menuGrid = document.getElementById('menuGrid');
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    let filteredMenu = menuData.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchTerm) || 
                             item.description.toLowerCase().includes(searchTerm);
        const matchesDietary = activeDietaryFilters.length === 0 || 
                               activeDietaryFilters.every(filter => item.badges.includes(filter));
        
        return matchesCategory && matchesSearch && matchesDietary;
    });
    
    menuGrid.innerHTML = filteredMenu.map(item => `
        <div class="menu-item" onclick="showItemModal(${item.id})">
            <div class="item-image">${item.emoji}</div>
            <div class="item-content">
                <div class="item-header">
                    <div class="item-name">${item.name}</div>
                    <div class="item-price">$${item.price}</div>
                </div>
                <div class="item-badges">
                    ${item.badges.map(badge => 
                        `<span class="badge ${badge}">${getBadgeText(badge)}</span>`
                    ).join('')}
                </div>
                <div class="item-rating">
                    <span class="stars">${getStars(item.rating)}</span>
                    <span class="rating-count">(${item.reviews})</span>
                </div>
                <div class="item-description">${item.description}</div>
                <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${item.id})">
                    Add to Cart 🛒
                </button>
            </div>
        </div>
    `).join('');
}

function getBadgeText(badge) {
    const badges = {
        'vegan': '🌱 Vegan',
        'gluten-free': '🌾 GF',
        'spicy': '🌶️ Spicy'
    };
    return badges[badge] || badge;
}

function getStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '⭐'.repeat(fullStars);
    if (hasHalfStar) stars += '⭐';
    return stars;
}

function showItemModal(itemId) {
    const item = menuData.find(i => i.id === itemId);
    const modal = document.getElementById('itemModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="modal-emoji">${item.emoji}</div>
        <h2 class="modal-title">${item.name}</h2>
        <div class="modal-price">$${item.price}</div>
        <div class="modal-rating">
            <span class="stars">${getStars(item.rating)}</span>
            <span class="rating-count">(${item.reviews} reviews)</span>
        </div>
        <div class="item-badges">
            ${item.badges.map(badge => 
                `<span class="badge ${badge}">${getBadgeText(badge)}</span>`
            ).join('')}
        </div>
        
        <div class="modal-section">
            <h3>Description</h3>
            <p>${item.description}</p>
        </div>
        
        <div class="modal-section">
            <h3>🥘 Ingredients</h3>
            <ul>
                ${item.ingredients.map(ing => `<li>${ing}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-section">
            <h3>⚠️ Allergen Information</h3>
            <p>${item.allergens.length > 0 ? 
                'Contains: ' + item.allergens.join(', ') : 
                'No common allergens ✅'}</p>
        </div>
        
        <div class="reviews">
            <h3>⭐ Customer Reviews</h3>
            ${item.userReviews.map(review => `
                <div class="review">
                    <div class="review-header">
                        <span class="reviewer-name">${review.name}</span>
                        <span class="review-stars">${getStars(review.rating)}</span>
                    </div>
                    <div class="review-text">${review.text}</div>
                </div>
            `).join('')}
        </div>
        
        <button class="modal-add-to-cart" onclick="addToCart(${item.id}); closeModal()">
            Add to Cart $${item.price} 🛒
        </button>
    `;
    
    modal.classList.add('open');
}

function closeModal() {
    document.getElementById('itemModal').classList.remove('open');
}

function addToCart(itemId) {
    const item = menuData.find(i => i.id === itemId);
    cart.push(item);
    updateCart();
    
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = 'Added! ✅';
    btn.style.background = 'linear-gradient(135deg, #51cf66, #37b24d)';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = 'linear-gradient(135deg, #ff6b6b, #ff8e53)';
    }, 1000);
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.querySelector('.cart-count');
    
    cartCount.textContent = cart.length;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999;">Your cart is empty</p>';
        cartTotal.textContent = '$0.00';
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
    
    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-emoji">${item.emoji}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price}</div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})">✕</button>
        </div>
    `).join('');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

document.getElementById('searchInput').addEventListener('input', renderMenu);

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        activeCategory = this.dataset.category;
        renderMenu();
    });
});

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const filter = this.dataset.filter;
        if (activeDietaryFilters.includes(filter)) {
            activeDietaryFilters = activeDietaryFilters.filter(f => f !== filter);
            this.classList.remove('active');
        } else {
            activeDietaryFilters.push(filter);
            this.classList.add('active');
        }
        renderMenu();
    });
});

document.getElementById('cartBtn').addEventListener('click', function() {
    document.getElementById('cartSidebar').classList.add('open');
});

document.getElementById('closeCart').addEventListener('click', function() {
    document.getElementById('cartSidebar').classList.remove('open');
});

document.querySelector('.close-modal').addEventListener('click', closeModal);

document.getElementById('itemModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});

document.querySelector('.checkout-btn').addEventListener('click', function() {
    if (cart.length === 0) {
        alert('Your cart is empty! 🛒');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    alert(`Order placed! 🎉\n\nTotal: $${total.toFixed(2)}\n\nThank you for your order!`);
    cart = [];
    updateCart();
    document.getElementById('cartSidebar').classList.remove('open');
});

renderMenu();
updateCart();
