const shopName = "DeskTech";
console.log(`Welcome to ${shopName}`);

function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

const calculatedTotal = (price, quantity) => price * quantity;

console.log(formatPrice(calculatedTotal(49.5, 3)));

const products = [
    {
        id: 1,
        name: "Keyboard",                                            
        description: "75% layout, hot-swappable switches, RGB backlight",
        price: 89.99,                                               
        image: "images/jl-cabrera-p5rgceFiOH0-unsplash.jpg"          
    },                                                              
    {
        id: 2,
        name: "Mouse",
        description: "Ergonomic shape, 4000 DPI sensor, 70-hour battery",
        price: 49.99,
        image: "images/barry-a-O5CZSXxT8NE-unsplash.jpg"
    },
    {
        id: 3,
        name: "Headset",
        description: "Closed-back, noise-cancelling microphone, USB-C",
        price: 119.00,
        image: "images/qasim-malick-HH-s1g79xX0-unsplash.jpg"
    }
];

console.log(products.length); 

products.forEach(product => {
    console.log(`${product.name} – ${formatPrice(product.price)}`);
});