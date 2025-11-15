// Eita Hoilo Ekta Way But It's Not A good Practice

// function firstCardData(){
//     const name = document.getElementById("first-card-name").innerText
//     const price = document.getElementById("first-card-price").innerText
//     console.log(name,price);
// }

// function secondCardData(){
//     const name = document.getElementById("second-card-name").innerText
//     const price = document.getElementById("second-card-price").innerText
//     console.log(name,price);
// }

// function thirdCardData(){
//     const name = document.getElementById("third-card-name").innerText
//     const price = document.getElementById("third-card-price").innerText
//     console.log(name,price);
// }


// Now We See The Best Practice



let totalPrice = 0;
function getProductData(card){

    const name = card.dataset.name
    const price = parseInt(card.dataset.price)

    totalPrice+=price
console.log(totalPrice,"totalPrice");
    console.log(name,price);
}