let cart = [];
let total = [];

function addToCart(item, price) {
    cart.push({item, price});
    total += price;
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cartItems");
    const totalSpan = document.getElementById("total");

    cartItems.innerHTML = "";
    cart.forEach(c => {
        const li = document.getElementById("li");
    });

    totalSpan.textContent = total;
}

function placeOrder() {
    const name = document.getElementById("name").Value;
    const phone = document.getElementById("phone").value;
    const location = document.getElementById("location").value;

    if (!name || !phone || !location || cart.length === 0) {
        alert("please fill all details and add food.");
        return;
    }

    alert (
         "Order placed successfully! \n\n" + 
         "Name: " + name +
         "\nPhone: " + phone +
         "\nLocation: " + location +
         "\nTotal: MWK " + total +
        );

        cart = [];
        total = 0;
        displayCart();

}