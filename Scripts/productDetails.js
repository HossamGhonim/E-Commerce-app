import { cart, addToCart, updateQuantityInHeader } from '../Scripts/cart.js';

updateQuantityInHeader();

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

fetch('../products.json')
    .then(response => response.json())
    .then(data => {
        let matchingProduct;

        for (let category in data) {
            matchingProduct = data[category].find(product => product.id == productId);
            
            if (matchingProduct)
                break;
        }
        
        
        // if (matchingProduct)
        //     console.log(matchingProduct);

        document.getElementById('product-container').innerHTML = `
            <div class="col-md-6">
                <div id="productCarousel" class="carousel slide" data-bs-ride="carousel">
                    <div class="carousel-inner">
                        <div class="carousel-item active">
                            <img src="${matchingProduct.image}" class="d-block w-100" alt="Product Image"
                                style="height: 400px; object-fit: contain;">
                        </div>
                       
                    </div>
                    <button class="carousel-control-prev text-dark" type="button" data-bs-target="#productCarousel"
                        data-bs-slide="prev">
                        <span class="carousel-control-prev-icon">
                            <i class="fa-solid fa-angle-left"></i>
                        </span>
                    </button>
                    <button class="carousel-control-next text-dark" type="button" data-bs-target="#productCarousel"
                        data-bs-slide="next">
                        <span class="carousel-control-next-icon">
                            <i class="fa-solid fa-angle-right"></i>
                        </span>
                    </button>
                </div>
            </div>

            <div class="col-md-6">
                <h1 class="mb-5">${matchingProduct.name}</h1>
                <h6>Desctiption</h6>
                <p>${matchingProduct.description}</p>
                
                <div class="row">
                    <div class="d-flex justify-content-start">
                        <div class="col-3">
                            <p class="text-warning mb-1 d-flex align-items-center">
                                <span class="d-flex align-self-center">
                                <svg class="icon-20" xmlns="http://www.w3.org/2000/svg" width="20" viewBox="0 0 24 24"
                                    fill="none">
                                    <path fill-rule="evenodd" clip-rule="evenodd"
                                        d="M13.1043 4.17701L14.9317 7.82776C15.1108 8.18616 15.4565 8.43467 15.8573 8.49218L19.9453 9.08062C20.9554 9.22644 21.3573 10.4505 20.6263 11.1519L17.6702 13.9924C17.3797 14.2718 17.2474 14.6733 17.3162 15.0676L18.0138 19.0778C18.1856 20.0698 17.1298 20.8267 16.227 20.3574L12.5732 18.4627C12.215 18.2768 11.786 18.2768 11.4268 18.4627L7.773 20.3574C6.87023 20.8267 5.81439 20.0698 5.98724 19.0778L6.68385 15.0676C6.75257 14.6733 6.62033 14.2718 6.32982 13.9924L3.37368 11.1519C2.64272 10.4505 3.04464 9.22644 4.05466 9.08062L8.14265 8.49218C8.54354 8.43467 8.89028 8.18616 9.06937 7.82776L10.8957 4.17701C11.3477 3.27433 12.6523 3.27433 13.1043 4.17701Z"
                                        fill="#FFD329">
                                    </path>
                                </svg>
                                </span>
                                <span class="text-dark ms-2">
                                    ${matchingProduct.rating.stars}
                                </span>
                                <small class="text-muted ms-2">(${matchingProduct.rating.count} reviews)</small>
                            </p>
                            <h3 class="text-primary mb-3">$${(matchingProduct.priceCents / 100).toFixed(2)}</h3>
                        </div>
                        <div class="co">
                            <small class="d-inline-flex mb-3 px-3 py-2 fw-semibold text-success-emphasis bg-success-subtle border
                                border-success-subtle rounded-2 added-to-cart-label-${matchingProduct.id} d-none">
                                Added
                            </small>

                            <small class="d-inline-flex mb-3 px-3 py-2 fw-semibold text-danger-emphasis bg-danger-subtle border
                                border-danger-subtle rounded-2 out-of-stock-label-${matchingProduct.id} d-none">
                                Can't add more
                            </small>
                        </div>
                    </div>
                </div>

                <div class="d-flex align-items-center">
                    <p class="text-success stock-quantity-${matchingProduct.id}">In Stock: ${matchingProduct.quantity}</p>

                    <span class="product-quantity-container ms-5">
                        <select class="selected-quantity-${matchingProduct.id}">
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

                <div class="d-flex gap-3 mt-4">
                    <button class="btn btn-success px-4 add-to-cart-btn" data-product-id="${matchingProduct.id}">Add to Cart</button>
                    <button class="btn btn-outline-danger px-4">Wishlist</button>
                </div>
            </div>
        `;

        addToCart();
    });