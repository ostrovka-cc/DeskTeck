function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

const calculatedTotal = (price, quantity) => price * quantity;


const products = [
    {
        id: 1,
        name: "Nova K75 Mechanical Keyboard",                                            
        description: "75% layout, hot-swappable switches, RGB backlight",
        price: 89.99,                                               
        image: "images/keyboard.jpg"          
    },                                                              
    {
        id: 2,
        name: "Glide Pro Wireless Mouse",
        description: "Ergonomic shape, 4000 DPI sensor, 70-hour battery",
        price: 49.99,
        image: "images/mouse.jpg"
    },
    {
        id: 3,
        name: "Echo Studio Headset",
        description: "Closed-back, noise-cancelling microphone, USB-C",
        price: 119.00,
        image: "images/headset.jpg"
    },
    {
        id: 3,
        name: "Lumo Arc Desk Lamp",
        description: "Adjustable arm, 3 color temperatures, USB-C charging port",
        price: 1030231.3232,
        image: "images/desk-lam.jpg"
    }
];

const listOfProducts = document.querySelector(".product-grid");

function createProductCard(product)
{
    return `
        <article class="product-card">
            <h3>${product.name}</h3>
            <img src="${product.image}" alt="${product.name}">
            <p>${product.description}</p>
            <p class="price">${formatPrice(product.price)}</p>
            <button>Add to cart</button>
        </article>
    `;
}

const productCard = (product) => createProductCard(product);

const cards = products.map(productCard).join("");
console.log(cards);

listOfProducts.innerHTML = cards;