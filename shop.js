let tween = gsap.to("#text", {
    text: { value: "Modest Muse Products !" },
    duration: 3,
    delay: 2,
    ease: "none"
})

gsap.to("#headingtext", {
    text: { value: "Timeless Modesty,<br>Modern Elegance" },
    duration: 3,
    delay: 2,
    ease: "none"
})

gsap.from(".category-card", {
     y: -80,
    opacity: 10,
    duration: 1,
});
gsap.from("#ourproducts", {
    y: -120,
    opacity: 0,
    duration: 0.8,
    stagger: 0.8,
    ease: "power2.out"
});

function allCategories(a, b, c) {
    this.name = a;
    this.price = b;
    this.src = c;
}
var Fancyabaya = [
    new allCategories("Black Abaya", "$55", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4jfSWHQGcfcEPb4w_Efa8YBzEYOIzxwIspeaWdS-xgA&s=10"),
    new allCategories("Fancy Brown Abaya", "$50", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoGo_nqvhn_OO3Q3rJpn4U13jwqOT7u8r6iPt98L9s3g&s=10"),
    new allCategories("Mehroon Red Abaya", "$60", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBUQzKidvNvMHtoPmwL8rK83s9c9-A0JJiD2zzu0r-QQ&s=10"),
    new allCategories("Mergenda Abaya", "$90", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREfCeX7Y_5Xml47fBK8tfMBGYuZGwIp9KBtp7_IO6USQ&s=10"),
];

var Simpleabaya = [
    new allCategories("Full WHITE ABAYA", "$100", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR4hIuONQc6y2UqVdi1XdJjAyi4jrC4lnxpev73aUQbg&s=10"),
    new allCategories("black embroided abaya", "$90", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSyZYObMCGAjKOWZPUvJFkX9Z0buHPhYUHrbwgEQ_p5w&s=10"),
    new allCategories("Full Mergenda abaya", "$80", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf5DHu3sQ-oTxu2MPgg126wUslkOmLesb0dFgBgTJxGw&s=10"),
    new allCategories("Orange abaya", "$80", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWFAph6MVwprpLTP3UbK5kV8HGTRjovWr78Eu74xR-FA&s=10"),

];
var Embroidedabaya = [
    new allCategories("Greyish embroided Abaya", "$70", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-jVGGYZhKpgPQgU3zsxfLi2jK7jXvV5tJspZH6VIpHQ&s=10"),
    new allCategories("Pink Black Abaya", "$60", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzR-8DtAZYdRYwA6nBMtxJIk_VBnOYI8jeOsmQTLlmdQ&s=10"),
    new allCategories("white abaya with hijab", "$80", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXujLSwQF0Skp5LtrU7nj4wr6slQuqCClY8GEVSdOo2g&s=10"),
    new allCategories("red abaya with hijab", "$75", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAfF9vT9qjVwgWtSslAOBjCaTCy8TmiMmjBrvtm_7-7A&s"),
];
var Naqababaya = [
    new allCategories("Elegant white abaya with hijab", "$100", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrtwy_IJGsa68emT3y1TtzmeQkGKa6tzSBv3TCJ5Jl5A&s=10"),
    new allCategories("Elegant white abaya with green hijab", "$120", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjNguxWdr16HZNUIDLO_ftAyx3xXXG-FiGn3ZEs5iqsg&s=10"),
    new allCategories("white abaya with fancy hijab", "$109", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-8N_vkoAvstElNTeqwX987EHNsDz8Se9-ADfcRKaKYA&s=10"),
];

var Accessories = [
    new allCategories("Cotton Hijab", "$30", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4eArkX0sbwHh9MOC_6CKiTviQgjfZY3BWQhsN7IkhDA&s"),
    new allCategories("Zip abaya with hijab", "$70", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3_3bBeX8Gi-8JTpTAIitZjLHCT19sTNLF6Ag6oFLAcIxQdt05D8l57zQ&s=10"),
    new allCategories("eid abaya", "$109", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM8I2GhXyUsLTN-An7X4EqkJGwYH_1HJ0_ijsH9LQHHg&s"),
];

allCategories.prototype.renderCard = function () {
    return `

     <div class="col">
    <div class="card h-100">
      <img src="${this.src}" class="card-img-top furniture-img" alt="...">
      <div class="card-body">
        <h5 class="card-title">${this.name.toUpperCase()}</h5>
      </div>
      <div class="card-footer d-flex justify-content-between align-items-center">
        <small class="text">Price:${this.price}</small>
 <button onclick='addToCart(${JSON.stringify(this)})'
        class="bg-white text-black px-2 py-2 rounded border-0">
        Add to Cart
        </button>
      </div>
    </div>
  </div>
          `
};
var ourProducts = document.getElementById("ourproducts");
for (var product of Fancyabaya) {
    ourProducts.innerHTML += product.renderCard();
}
for (var product of Simpleabaya) {
    ourProducts.innerHTML += product.renderCard();
}
for (var product of Embroidedabaya) {
    ourProducts.innerHTML += product.renderCard();
}
for (var product of Naqababaya) {
    ourProducts.innerHTML += product.renderCard();
}
for (var product of Accessories) {
    ourProducts.innerHTML += product.renderCard();
}

var cart = [];

function addToCart(product) {

    cart.push(product);

    showCart();
}

function showCart() {

    var cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    for (var item of cart) {

        cartItems.innerHTML += `
        <div class="d-flex align-items-center gap-2 border p-2 mb-2">

        <img src="${item.src}" width="50">

        <div>
        <div class="name">${item.name}</div>
        <div>${item.price}</div>
        </div>

        </div>
        `;
    }
}



function addToCart(product) {

    cart.push(product);

    var carousel = document.getElementById("carouselExampleSlidesOnly");
    if (carousel) {
        carousel.style.display = "none";
    }
    var productsSection = document.getElementById("ourproducts");
    if (productsSection) {
        productsSection.style.display = "none";
    }
    var mainContent = document.querySelector(".container") || document.body;
    mainContent.innerHTML = `

        <h1 class="text-center productname mt-4">
         Product Cart Succssfully lets Continue Shopping
        </h1>
        <div class="card mt-4 p-4 shadow-lg mx-auto"
        style="max-width: 500px;
        border-radius: 15px;
        background: #e0ff8d;">

            <img src="${product.src}"
            class="card-img-top mx-auto my-5"
            style="max-width: 350px;
            width: 400px;
            height: 400px;
            border-radius: 50%;
            object-fit: cover:
            border:2px solid black">

            <div class="card-body text-center">

                <h3 class="card-title fw-bold mt-2">
                ${product.name.toUpperCase()}
                </h3>

                <div class="mt-3">
                    <h4 class="text fw-bold m-0 p-3"
                    style="background: #000000;
                    border-radius: 10px;">
                    Price: ${product.price}
                    </h4>
                </div>
                <button onclick="location.reload()" class="btn btn-lg mt-4 w-100 fw-bold"> Continue Shopping </button>

            </div>

        </div>
    `;
}
