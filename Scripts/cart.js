// export const cart = JSON.parse(localStorage.getItem('cart')) || [];

// export function addToCart() {
//     const timeoutIds = {};
//     document.querySelectorAll('.add-to-cart-btn').forEach((button) => {
//         button.addEventListener('click', () => {
//             const productId = button.dataset.productId;
//             const selectedQuantity = Number(document.querySelector(`.selected-quantity-${productId}`).value);
//             const stockQuantity = Number(document.querySelector(`.stock-quantity-${productId}`).innerText.split(' ')[2]);

//             // ✅ get price & image from DOM (adjust selectors to match your HTML)
//             const productPrice = Number(document.querySelector(`.product-price-${productId}`).innerText.replace('$', ''));
//             const productImage = document.querySelector(`.product-image-${productId}`).src;

//             let matchingProduct;

//             // cart
//             let len = cart.length;
//             for (let i = 0; i < len; ++i) {
//                 if (cart[i].productId === productId) {
//                     matchingProduct = cart[i];
//                 }
//             }

//             if (matchingProduct) {
//                 if ((matchingProduct.quantity + selectedQuantity) > stockQuantity) {
//                     showTemporaryMessage(`.out-of-stock-label-${productId}`, timeoutIds, productId);
//                 } else {
//                     showTemporaryMessage(`.added-to-cart-label-${productId}`, timeoutIds, productId);
//                     matchingProduct.quantity += selectedQuantity;
//                 }
//             } else {
//                 if (selectedQuantity > stockQuantity) {
//                     showTemporaryMessage(`.out-of-stock-label-${productId}`, timeoutIds, productId);
//                 } else {
//                     showTemporaryMessage(`.added-to-cart-label-${productId}`, timeoutIds, productId);

//                     // ✅ push product with all details
//                     cart.push({
//                         productId: productId,
//                         price: productPrice,
//                         image: productImage,
//                         quantity: selectedQuantity
//                     });
//                 }
//             }

//             saveToLocalStorage();

//             // update cart total
//             let totalInCart = cart.reduce((sum, item) => sum + item.quantity, 0);
//             document.getElementById('cart-quantity').innerText = `Quantity: ${totalInCart}`;
//         });
//     });
// }

// function showTemporaryMessage(selector, timeoutIds, productId) {
//     document.querySelector(selector).classList.remove('d-none');

//     const previousTimeoutId = timeoutIds[productId];
//     if (previousTimeoutId) clearTimeout(previousTimeoutId);

//     const timeoutId = setTimeout(() => {
//         document.querySelector(selector).classList.add('d-none');
//     }, 1500);

//     timeoutIds[productId] = timeoutId;
// }

// export function saveToLocalStorage() {
//     localStorage.setItem('cart', JSON.stringify(cart));
// }

// export function updateQuantityInHeader() {
//     let totalInCart = cart.reduce((sum, item) => sum + item.quantity, 0);
//     document.getElementById('cart-quantity').innerText = `Quantity: ${totalInCart}`;
// }

export const cart = JSON.parse(localStorage.getItem('cart')) || [];


export function addToCart() {
    const timeoutIds = {};
    document.querySelectorAll('.add-to-cart-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const productId = button.dataset.productId;
            const selectedQuantity = Number(document.querySelector(`.selected-quantity-${productId}`).value);
            const stockQuantity = Number(document.querySelector(`.stock-quantity-${productId}`).innerText.split(' ')[2]);


            let matchingProduct;
            
            // cart
            let len = cart.length;
            for (let i = 0; i < len; ++i) {
                // console.log('what');
                if (cart[i].productId === productId) {
                    matchingProduct = cart[i];
                    // break;
                }
            }

            if (matchingProduct) {
                if ((matchingProduct.quantity + selectedQuantity) > stockQuantity) {
                    document.querySelector(`.out-of-stock-label-${productId}`).classList.remove('d-none');

                    const previousTimeoutId = timeoutIds[productId];

                    if (previousTimeoutId)
                        clearTimeout(previousTimeoutId);

                    const timeoutId = setTimeout(() => {
                        document.querySelector(`.out-of-stock-label-${productId}`).classList.add('d-none');
                    }, 1500);

                    timeoutIds[productId] = timeoutId;
                } else {
                    document.querySelector(`.added-to-cart-label-${productId}`).classList.remove('d-none');

                    const previousTimeoutId = timeoutIds[productId];

                    if (previousTimeoutId)
                        clearTimeout(previousTimeoutId);

                    const timeoutId = setTimeout(() => {
                        document.querySelector(`.added-to-cart-label-${productId}`).classList.add('d-none');
                    }, 1500);

                    timeoutIds[productId] = timeoutId;

                    matchingProduct.quantity += selectedQuantity;
                }
            } else {
                if (selectedQuantity > stockQuantity) {
                    document.querySelector(`.out-of-stock-label-${productId}`).classList.remove('d-none');

                    const previousTimeoutId = timeoutIds[productId];

                    if (previousTimeoutId)
                        clearTimeout(previousTimeoutId);

                    const timeoutId = setTimeout(() => {
                        document.querySelector(`.out-of-stock-label-${productId}`).classList.add('d-none');
                    }, 1500);

                    timeoutIds[productId] = timeoutId;
                } else {
                    document.querySelector(`.added-to-cart-label-${productId}`).classList.remove('d-none');

                    const previousTimeoutId = timeoutIds[productId];

                    if (previousTimeoutId)
                        clearTimeout(previousTimeoutId);

                    const timeoutId = setTimeout(() => {
                        document.querySelector(`.added-to-cart-label-${productId}`).classList.add('d-none');
                    }, 1500);

                    timeoutIds[productId] = timeoutId;

                    cart.push({
                        productId: productId,
                        quantity: selectedQuantity
                    });
                }
            }

            saveToLocalStorage();

            len = cart.length;
            let totalInCart = 0;
            for (let i = 0; i < len; ++i) {
                totalInCart += cart[i].quantity;
            }

            document.getElementById('cart-quantity').innerText = `Quantity: ${totalInCart}`;
        });
    });
}

export function saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

export function updateQuantityInHeader() {
    let len = cart.length;
    let totalInCart = 0;
    for (let i = 0; i < len; ++i) {
        totalInCart += cart[i].quantity;
    }

    document.getElementById('cart-quantity').innerText = `Quantity: ${totalInCart}`;
}