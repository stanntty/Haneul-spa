// PRODUCT FILTERING AND SEARCH

const categoryButtons = document.querySelectorAll('.category-filter');

const productItems = document.querySelectorAll('.product-item');

const productSearch = document.getElementById('productSearch');

const noResults = document.getElementById('noResults');

let selectedCategory = 'all';


// FILTER PRODUCTS FUNCTION

function filterProducts() {

    const searchValue = productSearch.value.toLowerCase().trim();

    let visibleProducts = 0;

    productItems.forEach(function(product) {

        const matchesCategory =
            selectedCategory === 'all' ||
            product.classList.contains(selectedCategory);

        const matchesSearch =
            product.textContent.toLowerCase().includes(searchValue);

        if (matchesCategory && matchesSearch) {

            product.style.display = '';

            visibleProducts++;

        } else {

            product.style.display = 'none';

        }

    });

    // SHOW OR HIDE NO RESULTS MESSAGE

    noResults.style.display =
        visibleProducts === 0 ? 'block' : 'none';

}


// CATEGORY BUTTONS

categoryButtons.forEach(function(button) {

    button.addEventListener('click', function() {

        selectedCategory = this.dataset.category;

        // REMOVE ACTIVE STYLE FROM ALL BUTTONS

        categoryButtons.forEach(function(btn) {

            btn.classList.remove('text-dark', 'fw-semibold');

            btn.classList.add('text-secondary');

        });

        // ADD ACTIVE STYLE TO CLICKED BUTTON

        this.classList.remove('text-secondary');

        this.classList.add('text-dark', 'fw-semibold');

        filterProducts();

    });

});


// SEARCH BAR

productSearch.addEventListener('input', filterProducts);
