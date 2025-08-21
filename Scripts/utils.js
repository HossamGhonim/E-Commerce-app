import { cart, addToCart, updateQuantityInHeader } from '../Scripts/cart.js';

export function renderProudcts(productTypes = ['pant', 'shirt', 'shoes', 'shorts', 't-shirt'], productRating = 0, productMaxPrice = 100, pricingSortFilter = 'random') {
    // update the Quantity in header
    updateQuantityInHeader();

    const productsGrid = document.getElementById('products-grid');
    let html = '';
    let productsToBeRendered = [];
    fetch('../products.json')
    .then(response => response.json())
    .then((data) => {
        for (let categories in data) {
            data[categories].forEach((item) => {
                if (productTypes.includes(item.name.split(' ')[0].toLowerCase()) && item.rating.stars >= productRating && (item.priceCents / 100).toFixed(2) <= productMaxPrice) {
                    productsToBeRendered.push(item);

                // html += `
                //     <div class="bg-white shadow p-4">
                //         <a class="get-product-details" data-product-id="${item.id}" style="cursor: pointer;">
                //             <img src="${item.image}" alt="Product" style="height: 300px;">
                //         </a>
                //         <h3 class="font-semibold text-lg">${item.name}</h3>

                //         <!-- Rating -->
                //         <div class="flex items-center mt-1 mb-2">
                //             <span class="text-yellow-500">★</span>
                //             <span class="text-dark-500 ms-1">${item.rating.stars}</span>    
                //             <span class="ml-2 text-gray-500 text-sm">(${item.rating.count})</span>

                //             <span class="product-quantity-container ms-5">
                //                 <select class="selected-quantity-${item.id}">
                //                     <option selected value="1">1</option>
                //                     <option value="2">2</option>
                //                     <option value="3">3</option>
                //                     <option value="4">4</option>
                //                     <option value="5">5</option>
                //                     <option value="6">6</option>
                //                     <option value="7">7</option>
                //                     <option value="8">8</option>
                //                     <option value="9">9</option>
                //                     <option value="10">10</option>
                //                 </select>
                //             </span>
                //         </div>

                //         <div class="row">
                //             <div class="col">
                //                 <p class="text-blue-600 font-bold text-lg mb-1">$${Number(item.priceCents / 100).toFixed(2)}</p>
                //                 <p class="text-sm text-success mb-4 stock-quantity-${item.id}">In Stock: ${item.quantity}</p>
                //             </div>
                //             <div class="col-7">
                //                 <small class="d-inline-flex mb-3 px-2 py-1 fw-semibold text-success-emphasis bg-success-subtle border
                //                     border-success-subtle rounded-2 added-to-cart-label-${item.id} d-none">
                //                     Added
                //                 </small>

                //                 <small class="d-inline-flex d-flex mb-3 px-2 py-1 fw-semibold text-danger-emphasis bg-danger-subtle border
                //                     border-danger-subtle rounded-2 out-of-stock-label-${item.id} d-none">
                //                     Can't add more
                //                 </small>
                //             </div>
                //         </div>

                //         <div class="mt-auto flex gap-2">
                //             <button class="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 add-to-cart-btn" data-product-id="${item.id}">
                //                 Add to Cart
                //             </button>
                //             <button class="bg-pink-500 text-white px-3 py-1 rounded-lg hover:bg-pink-600">
                //                 Wishlist
                //             </button>
                //         </div>
                //     </div>
                // `;
                }
            });
            localStorage.setItem('products', JSON.stringify(productsToBeRendered));

        }

        // console.log(productsToBeRendered.length);
        // console.log(productsToBeRendered);

        if (pricingSortFilter == 'lowtohigh') {
            productsToBeRendered.sort((a, b) => a.priceCents - b.priceCents);
        } else if (pricingSortFilter == 'hightolow') {
            productsToBeRendered.sort((a, b) => b.priceCents - a.priceCents);
        }

        productsToBeRendered.forEach(item => {
            html += `
                <div class="bg-white shadow p-4">
                    <a class="get-product-details" data-product-id="${item.id}" style="cursor: pointer;">
                        <img src="${item.image}" alt="Product" style="height: 300px;">
                    </a>
                    <h3 class="font-semibold text-lg">${item.name}</h3>

                    <!-- Rating -->
                    <div class="flex items-center mt-1 mb-2">
                        <span class="text-yellow-500">★</span>
                        <span class="text-dark-500 ms-1">${item.rating.stars}</span>    
                        <span class="ml-2 text-gray-500 text-sm">(${item.rating.count})</span>

                        <span class="product-quantity-container ms-5">
                            <select class="selected-quantity-${item.id}">
                                <option selected value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                                <option value="6">6</option>
                                <option value="7">7</option>
                                <option value="8">8</option>
                                <option value="9">9</option>
                                <option value="10">10</option>
                            </select>
                        </span>
                    </div>

                    <div class="row">
                        <div class="col">
                            <p class="text-blue-600 font-bold text-lg mb-1">$${Number(item.priceCents / 100).toFixed(2)}</p>
                            <p class="text-sm text-success mb-4 stock-quantity-${item.id}">In Stock: ${item.quantity}</p>
                        </div>
                        <div class="col-7">
                            <small class="d-inline-flex mb-3 px-2 py-1 fw-semibold text-success-emphasis bg-success-subtle border
                                border-success-subtle rounded-2 added-to-cart-label-${item.id} d-none">
                                Added
                            </small>

                            <small class="d-inline-flex d-flex mb-3 px-2 py-1 fw-semibold text-danger-emphasis bg-danger-subtle border
                                border-danger-subtle rounded-2 out-of-stock-label-${item.id} d-none">
                                Can't add more
                            </small>
                        </div>
                    </div>

                    <div class="mt-auto flex gap-2">
                        <button class="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 add-to-cart-btn" data-product-id="${item.id}">
                            Add to Cart
                        </button>
                        <button class="bg-pink-500 text-white px-3 py-1 rounded-lg hover:bg-pink-600">
                            Wishlist
                        </button>
                    </div>
                </div>
            `;
        });

        productsGrid.innerHTML = html;


        // render the filters values
        document.getElementById('search-input-field').value = '';
        // document.querySelector(`input[type="radio"][value="${productRating}"]`).checked = true;
        document.getElementById('selectedPrice').value = productMaxPrice;
        document.getElementById('priceValue').innerText = productMaxPrice;
        document.getElementById('pricing-sort-filter').value = pricingSortFilter;
        document.querySelectorAll('input[type="checkbox"][name="productType"]').forEach((one) => {
            if (productTypes.includes(one.value)) {
                one.checked = true;
            } else {
                one.checked = false;
            }
        });


        // move to product-details page when clicking a product image
        document.querySelectorAll('.get-product-details').forEach((link) => {
            link.addEventListener('click', (e) => {
                window.location.href = `../Pages/product-details.html?id=${e.currentTarget.dataset.productId}`;
            });
        });

        addToCart();
    });
}