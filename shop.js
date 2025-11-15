// Products data array
const products = [
    {
        id: 1,
        image: 'Images/products/prodcut (1).jpeg',
        badge: 'new',
        badgeColor: 'black',
        title: 'Omega Seamaster',
        price: 2000.90
    },
    {
        id: 2,
        image: 'Images/products/prodcut (4).jpg',
        badge: 'sale',
        badgeColor: 'pink',
        title: 'Rolex Submariner',
        price: 2500.90
    },
    {
        id: 3,
        image: 'Images/products/prodcut (2).jpeg',
        badge: 'new',
        badgeColor: 'black',
        title: 'Casio G-Shock',
        price: 1900.90
    },
    {
        id: 4,
        image: 'Images/products/prodcut (3).jpeg',
        badge: 'popular',
        badgeColor: 'gray',
        title: 'Tag Heuer Carrera',
        price: 1500.50
    },
    {
        id: 1,
        image: 'Images/products/more (1).jpeg',
        badge: 'new',
        badgeColor: 'black',
        title: 'Seiko Presage',
        price: 22.90
    },
    {
        id: 2,
        image: 'Images/products/more.jpeg',
        badge: 'sale',
        badgeColor: 'pink',
        title: 'Fossil Chronograph',
        price: 25.90
    },
    {
        id: 3,
        image: 'Images/products/more (2).jpeg',
        badge: 'new',
        badgeColor: 'black',
        title: 'Tissot PRX',
        price: 19.90
    },
    {
        id: 4,
        image: 'Images/products/more (4).jpeg',
        badge: 'popular',
        badgeColor: 'gray',
        title: 'Citizen Eco-Drive',
        price: 35.50
    },
    
];


// Function to render products
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    products.forEach(product => {
        const productCard = `
            <div class="product-card">
                <div class="product-image">
                    <span class="badge badge-${product.badgeColor}">${product.badge}</span>
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <div class="product-info">
                    <h3>${product.title}</h3>
                    <p class="price">$${product.price.toFixed(2)}</p>
                </div>
            </div>
        `;
        productsGrid.innerHTML += productCard;
    });
}

// Render products when page loads
document.addEventListener('DOMContentLoaded', renderProducts);
