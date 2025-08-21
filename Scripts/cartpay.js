
// const allproducts = localStorage.getItem('products');
// const cartpay = localStorage.getItem("cart");

// let products = [];   // full product details
// let cart = [];  // only {id, quantity}

// // Load products (details)
// if (allproducts !== null) {
//     products = JSON.parse(allproducts);
// }

// // Load saved cart items
// if (cartpay !== null) {
//     cart = JSON.parse(cartpay);
// }

// console.log("Products loaded:", products);
// console.log("Cart loaded:", cart);




// renderCart();


// function renderCart() {
//     const cartDiv = document.getElementById("cart");
//     const totalSpan = document.getElementById("total");
//     cartDiv.innerHTML = "";
//     let total = 0;

//     if (cart.length === 0) {
//         cartDiv.innerHTML = `<p class="text-center" style='color:gray'>Your cart is empty.</p>`;
//     }

//     cart.forEach(item => {
//         // Find product details from products array
//         const product = products.find(p => p.id === item.id);
        
//         var image = product.image; // Add image to item
//         var price = product.priceCents; // Add price to item
//         console.log(image, price);
        
//         total += parseFloat(price / 100) * parseInt(item.quantity);
//         const div = document.createElement("div");
//         div.classList.add("cart-item");
//         div.innerHTML = `
//       <span><img src="${image}"></img>  
//       $${parseFloat(price / 100).toFixed(2)} × ${parseInt(item.quantity)} 
//       = $${(parseFloat(price / 100) * parseInt(item.quantity)).toFixed(2)}</span>
//       <div>
//         <button onclick="increaseQuantity(${item.id})">+</button>
//         <button onclick="decreaseQuantity(${item.id})">-</button>
//         <button onclick="removeFromCart(${item.id})">Remove</button>
//       </div>
//     `;
//         cartDiv.appendChild(div);
//     });

//     totalSpan.textContent = total.toFixed(2);
// }

// function saveCart() {
//     localStorage.setItem("cart", JSON.stringify(cart));
// }

// function increaseQuantity(id) {
//     const item = cart.find(i => i.id === id);
//     if (item) {
//         item.quantity++;
//         saveCart();
//         renderCart();
//     }
// }

// function decreaseQuantity(id) {
//     const item = cart.find(i => i.id === id);
//     if (item) {
//         if (item.quantity > 1) {
//             item.quantity--;
//         } else {
//             cart = cart.filter(i => i.id !== id);
//         }
//         saveCart();
//         renderCart();
//     }
// }

// function removeFromCart(id) {
//     cart = cart.filter(i => i.id !== id);
//     saveCart();
//     renderCart();
// }

// function addToCart(productId, selectedQuantity, stockQuantity) {
//     let matchingProduct = cart.find(p => p.id == productId);
//     if (matchingProduct) {
//         if (matchingProduct.quantity + selectedQuantity > stockQuantity) {
//             alert(`Cannot add more than available stock (${stockQuantity})`);
//             return;
//         }
//         matchingProduct.quantity += selectedQuantity;
//     } else {
//         if (selectedQuantity > stockQuantity) {
//             alert(`Cannot add more than available stock (${stockQuantity})`);
//             return;
//         }
//         const product = {
//             id: productId,
//             quantity: selectedQuantity,
//             priceCents: Number(document.querySelector(`.price-cents-${productId}`).innerText),
//             name: document.querySelector(`.product-name-${productId}`).innerText,   
//             image: document.querySelector(`.product-image-${productId}`).src
//         };
//         cart.push(product);
//     }
//     saveCart();
//     renderCart();
// }

// // ================= FORM VALIDATION =================

// const form = document.getElementById("checkoutForm");
// form.addEventListener("submit", function (e) {
//     e.preventDefault();
//     let valid = true;

//     const name = document.getElementById("name").value.trim();
//     if (name === "") {
//         document.getElementById("nameError").innerText = "Name is required";
//         valid = false;
//     } else document.getElementById("nameError").innerText = "";

//     const email = document.getElementById("email").value.trim();
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//         document.getElementById("emailError").innerText = "Enter a valid email";
//         valid = false;
//     } else document.getElementById("emailError").innerText = "";

//     const city = document.getElementById("city").value.trim();
//     if (city === "") {
//         document.getElementById("cityError").innerText = "City is required";
//         valid = false;
//     } else document.getElementById("cityError").innerText = "";

//     const street = document.getElementById("street").value.trim();
//     if (street === "") {
//         document.getElementById("streetError").innerText = "Street is required";
//         valid = false;
//     } else document.getElementById("streetError").innerText = "";

//     const phone = document.getElementById("phone").value.trim();
//     const phoneRegex = /^(010|011|012|015)[0-9]{8}$/;
//     if (!phoneRegex.test(phone)) {
//         document.getElementById("phoneError").innerText = "Enter a valid Egyptian phone (e.g. 01012345678)";
//         valid = false;
//     } else document.getElementById("phoneError").innerText = "";

//     if (valid && cart.length > 0) {
//         const orderDetails = cart.map(item => `ID ${item.id} × ${item.quantity}`).join(", ");
//         document.getElementById("orderSummary").innerHTML = `
//       <h3>Order Placed Successfully ✅</h3>
//       <p>Thank you, <b>${name}</b>!</p>
//       <p>Your order: <b>${orderDetails}</b></p>
//       <p>Total: $${document.getElementById("total").textContent}</p>
//       <p>Delivery to: <b>${city}, ${street}</b></p>
//       <p>We will contact you at: <b>${phone}</b></p>
//     `;
//         form.reset();
//         cart = [];
//         saveCart();
//         renderCart();
//     } else if (cart.length === 0) {
//         document.getElementById("orderSummary").innerHTML = `<p class="text-center" style='color:red'>⚠ Your cart is empty!</p>`;
//     }
// });
const allproducts = localStorage.getItem('products');
const cartpay = localStorage.getItem("cart");

let products = [];   // full product details
let cart = [];       // only {id, quantity, priceCents, name, image}

// Load products (details)
if (allproducts !== null) {
    products = JSON.parse(allproducts);
}

// Load saved cart items
if (cartpay !== null) {
    cart = JSON.parse(cartpay);
}

console.log("Products loaded:", products);
console.log("Cart loaded:", cart);

renderCart();
function renderCart() {
    const cartDiv = document.getElementById("cart");
    const totalSpan = document.getElementById("total");
    cartDiv.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartDiv.innerHTML = `<p class="text-center" style='color:gray'>Your cart is empty.</p>`;
    }

    cart.forEach(item => {
        // Get product details from products array using id
        const product = products.find(p => p.id == item.productId);
        if (!product) {
            // If product not found, skip this cart item
            return;
        }
        var image = product.image;
        var price = product.priceCents;
        var name = product.name;
        console.log(image, price);
        
        total += (price / 100) * item.quantity;

        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
      <span><img src="${image}" alt="${name}" style="width:40px;height:40px;object-fit:cover;margin-right:8px;">  
      <b>${name}</b> $${(price / 100).toFixed(2)} × ${item.quantity} 
      = $${((price / 100) * item.quantity).toFixed(2)}</span>
      <div>
        <button onclick="increaseQuantity('${item.productId}')">+</button>
        <button onclick="decreaseQuantity('${item.productId}')">-</button>
        <button onclick="removeFromCart('${item.productId}')">Remove</button>
      </div>
    `;
        cartDiv.appendChild(div);
    });

    totalSpan.textContent = total.toFixed(2);
}
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function increaseQuantity(id) {
    const item = cart.find(i => i.productId == id);
    if (item) {
        item.quantity++;
        saveCart();
        renderCart();
    }
}

function decreaseQuantity(id) {
    const item = cart.find(i => i.productId == id);
    if (item) {
        if (item.quantity > 1) {
            item.quantity--;
        } else {
            cart = cart.filter(i => i.productId != id);
        }
        saveCart();
        renderCart();
    }
}

function removeFromCart(id) {
    cart = cart.filter(i => i.productId != id);
    saveCart();
    renderCart();
}

function addToCart(productId, selectedQuantity, stockQuantity) {
    if (productId === undefined || productId === null) {
        console.error("❌ addToCart called without a valid productId!");
        return;
    }

    let matchingProduct = cart.find(p => p.id == productId);
    if (matchingProduct) {
        if (matchingProduct.quantity + selectedQuantity > stockQuantity) {
            alert(`Cannot add more than available stock (${stockQuantity})`);
            return;
        }
        matchingProduct.quantity += selectedQuantity;
    } else {
        if (selectedQuantity > stockQuantity) {
            alert(`Cannot add more than available stock (${stockQuantity})`);
            return;
        }
        // Get full product details from products array
        const product = products.find(p => p.id == productId);
        if (!product) {
            alert("Product not found!");
            return;
        }
        cart.push({
            id: productId,
            quantity: selectedQuantity,
            priceCents: product.priceCents,
            name: product.name,
            image: product.image
        });
    }
    saveCart();
    renderCart();
}

// ================= FORM VALIDATION =================

const form = document.getElementById("checkoutForm");
form.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById("name").value.trim();
    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    } else document.getElementById("nameError").innerText = "";

    const email = document.getElementById("email").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById("emailError").innerText = "Enter a valid email";
        valid = false;
    } else document.getElementById("emailError").innerText = "";

    const city = document.getElementById("city").value.trim();
    if (city === "") {
        document.getElementById("cityError").innerText = "City is required";
        valid = false;
    } else document.getElementById("cityError").innerText = "";

    const street = document.getElementById("street").value.trim();
    if (street === "") {
        document.getElementById("streetError").innerText = "Street is required";
        valid = false;
    } else document.getElementById("streetError").innerText = "";

    const phone = document.getElementById("phone").value.trim();
    const phoneRegex = /^(010|011|012|015)[0-9]{8}$/;
    if (!phoneRegex.test(phone)) {
        document.getElementById("phoneError").innerText = "Enter a valid Egyptian phone (e.g. 01012345678)";
        valid = false;
    } else document.getElementById("phoneError").innerText = "";

    if (valid && cart.length > 0) {
        const orderDetails = cart.map(item => `ID ${item.id} × ${item.quantity}`).join(", ");
        document.getElementById("orderSummary").innerHTML = `
      <h3>Order Placed Successfully ✅</h3>
      <p>Thank you, <b>${name}</b>!</p>
      <p>Total: $${document.getElementById("total").textContent}</p>
      <p>Delivery to: <b>${city}, ${street}</b></p>
      <p>We will contact you at: <b>${phone}</b></p>
    `;
        form.reset();
        cart = [];
        saveCart();
        renderCart();
    } else if (cart.length === 0) {
      document.getElementById("orderSummary").innerHTML = `<p class="text-center" style='color:red'>⚠ Your cart is empty!</p>`;
    }
});