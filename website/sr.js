let products = [
    { id: 1, name: "Laptop", price: 50000, image: "https://via.placeholder.com/150" },
    { id: 2, name: "Mobile", price: 20000, image: "https://via.placeholder.com/150" },
    { id: 3, name: "Headphones", price: 2000, image: "https://via.placeholder.com/150" },
    { id: 4, name: "Shoes", price: 1500, image: "https://via.placeholder.com/150" }
];

let cart = [];

function displayProducts() {
    let container = document.getElementById("product-list");
    container.innerHTML = "";

    products.forEach(product => {
        container.innerHTML += `
            <div class="product">
                <img src="${product.image}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    });
}

function addToCart(id) {
    cart.push(id);
    document.getElementById("cart-count").innerText = cart.length;
    alert("Added to cart!");
}

function viewCart() {
    alert("Items in cart: " + cart.length);
}

displayProducts();