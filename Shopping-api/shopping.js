let cart = [];

async function loadProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();

        let output = "";

        data.forEach(product => {
            output += `
                <div class="card">
                    <img src="${product.image}">
                    <h3>${product.title}</h3>
                    <p>₹ ${product.price}</p>
                    <button onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            `;
        });

        document.getElementById("products").innerHTML = output;

    } catch (error) {
        document.getElementById("products").innerHTML = "Error loading products";
    }
}

// Add to cart
function addToCart(id) {
    cart.push(id);
    document.getElementById("cartCount").innerText = cart.length;
}

loadProducts();


