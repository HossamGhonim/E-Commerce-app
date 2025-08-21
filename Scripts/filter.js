import { renderProudcts } from '../Scripts/utils.js';

const filter = document.getElementById('filter-btn');

filter.addEventListener('click', () => {
    let maxPrice, rating, pricingSortFilter = '';
    let productTypes = [];
    let searchText = document.getElementById('search-input-field').value;
    const productTypeKeyWords = {
        pants: 'pant',
        pant: 'pant',
        shorts: 'shorts',
        short: 'shorts',
        shirts: 'shirt',
        shirt: 'shirts',
        shoes: 'shoes',
        shoe: 'shoes',
        't-shirt': 't-shirt',
        't-shirts': 't-shirt',
        tshirt: 't-shirt',
        tshirts: 't-shirt'
    };

    const productPricingSortFilter = {
        lowtohigh: 'lowtohigh',
        'low-to-high': 'lowtohigh',
        'low to high': 'lowtohigh',

    };

    if (searchText) {
        searchText = searchText.split(' ');

        for (let i = 0; i < searchText.length; ++i) {
            const value = searchText[i].toLowerCase();
            // console.log(i);
            // console.log(value);
            if (productTypeKeyWords[value]) {
                productTypes.push(productTypeKeyWords[value]);
            } else if (value == 'low' && pricingSortFilter == '') {
                if (i + 2 < searchText.length) {
                    console.log(`i before is: ${i}`);
                    i += 2;
                    pricingSortFilter = 'lowtohigh';
                    console.log(`i after is: ${i}`);
                }
            } else if (value == 'high' && pricingSortFilter == '') {
                if (i + 2 < searchText.length) {
                    console.log(`i before is: ${i}`);
                    i += 2;
                    pricingSortFilter = 'hightolow';
                    console.log(`i after is: ${i}`);
                }
            } else if (value == 'rating' || value == 'rate' | value == 'rateing') {
                for (let j = i + 1; j < searchText.length; ++j) {
                    if (isNaN(searchText[j]) == false) {
                        rating = Number(searchText[j]);
                        i = j + 1;
                        break;
                    }
                }
            } else if (value == 'price' || value == 'pricing') {
                for (let j = i + 1; j < searchText.length; ++j) {
                    if (isNaN(searchText[j]) == false) {
                        maxPrice = Number(searchText[j]);
                        i = j + 1;
                        break;
                    }
                }
            }
        };

        if (!maxPrice) {
            maxPrice = 40;
        }

        if (!rating) {
            rating = 4;
        }

        if (productTypes.length <= 0) {
            productTypes = ['pant', 'shirt', 'shoes', 'shorts', 't-shirt'];
        }

        if (!pricingSortFilter) {
            pricingSortFilter = 'lowtohigh';
        }

        // console.log(`maxPrice: ${maxPrice}`);
        // console.log(`pricingSortFilter: ${pricingSortFilter}`);
        // console.log(`rating: ${rating}`);
        // console.log(`productTypes: ${productTypes}`);
        // console.log(productTypes);
    } else {
        maxPrice = Number(document.querySelector('input[type="range"]').value);
        productTypes = Array.from(document.querySelectorAll('input[type="checkbox"]:checked')).map(checked => checked.value);
        rating = Number(document.querySelector('input[type="radio"]:checked').value);
        pricingSortFilter = document.getElementById('pricing-sort-filter').value;

        // console.log(pricingSortFilter);


        if (productTypes.length <= 0)
            productTypes = ['pant', 'shirt', 'shoes', 'shorts', 't-shirt'];

        // console.log(productTypes);
    }

    renderProudcts(productTypes, rating, maxPrice, pricingSortFilter);
});


document.querySelectorAll('.get-product-details').forEach((productImage) => {
    productImage.addEventListener('click', (e) => {
        // e.preventDefault();
        const productId = productImage.dataset.productId;

        console.log(productId);
    });
});