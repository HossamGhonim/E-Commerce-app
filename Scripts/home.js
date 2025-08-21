import { renderProudcts } from '../Scripts/utils.js';

renderProudcts();

const selectedPrice = document.getElementById('selectedPrice');

selectedPrice.addEventListener('input', () => {
    document.getElementById('priceValue').innerText = selectedPrice.value;
});