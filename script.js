console.log("JavaScript connected");
const products = [
    { id: 1, name: "Shoes",price:999, image:"https://www.walkaroo.in/cdn/shop/files/3_e6e303ab-9323-405f-adc3-adde5d91761b.jpg?v=1753517376", category:"Footwear"},
    { id: 2, name: "Watch", price: 1499, image:"https://www.carlington.in/cdn/shop/files/Carlington_elite_analog_ladies_watch_CT_2007_rosewhite.jpg?v=1696689585&width=2400" },
    { id: 3, name: "Bag", price: 799, image:"https://m.media-amazon.com/images/I/61yMAsvoVSL._AC_UY1100_.jpg" },
    { id: 4, name: "Kitchen", price: 1999, image:"https://bergnerhome.in/cdn/shop/articles/Header-Banner-1.png?v=1718542473&width=2048",category:"kitchen" },
    { id: 4, name: "Women Clothing", price: 1599, image:"https://imgmediagumlet.lbb.in/media/2019/07/5d3ebd180c43b87fa97466c0_1564392728734.jpg", category:"clothing" },
    { id: 4, name: "Heels", price: 1099, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaGWK9RdqKCx8iR_Y58HCmkTeMAx6qeCJfJQ&s",category:"Footwear" },
    { id: 4, name: "Jewellery", price: 599, image:"https://zivarafashion.com/cdn/shop/products/IMG_8182.jpg?v=1653743428&width=1024" },
];

document.getElementById("categoryFilter").addEventListener("change", function(e) {
    const value = e.target.value;

    if (value === "all") {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === value);
        displayProducts(filtered);
    }
});
if (document.getElementById("product-list")) {
    const productList = document.getElementById("product-list");

    products.forEach(product => {
        const div = document.createElement("div");
        div.classList.add("product");

       div.innerHTML = `
    <img src="${product.image}" width="150">
    <h3>${product.name}</h3>
    <p>₹${product.price}</p>
    <button onclick="addToCart(${product.id})">Add to Cart</button>
`;

        productList.appendChild(div);
    });
}
document.getElementById("sortPrice").addEventListener("change", function(e) {
    let sorted = [...products];

    if (e.target.value === "low") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (e.target.value === "high") {
        sorted.sort((a, b) => b.price - a.price);
    }

    displayProducts(sorted);
});

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        const product = products.find(p => p.id === id);
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
}
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = cart.reduce((sum, item) => sum + item.quantity, 0);

    const counter = document.getElementById("cart-count");
    if (counter) counter.innerText = count;
}

updateCartCount();
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.innerText = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 2000);
}

if (document.getElementById("cart-items")) {
    const cartItemsDiv = document.getElementById("cart-items");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="removeFromCart(${index})">Remove</button>
        `;

        cartItemsDiv.appendChild(div);
    });

    document.getElementById("total").innerText = "Total: ₹" + total;
}
document.getElementById("search").addEventListener("input", function(e) {
    const value = e.target.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});


function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}