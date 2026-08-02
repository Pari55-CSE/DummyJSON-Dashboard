const loader = document.getElementById("loader");
const cartsContainer=document.getElementById("cartsContainer");
const searchInput=document.getElementById("search");
const sortSelect=document.getElementById("sort");

let allCarts=[];

async function fetchCarts(){

try{

    loader.style.display = "block";

const response=await fetch("https://dummyjson.com/carts");
const data=await response.json();

// Temporary delay for testing
    await new Promise(resolve => setTimeout(resolve, 1000));

allCarts=data.carts;

loader.style.display = "none";

updateCarts();

}catch(error){

loader.style.display = "none";
cartsContainer.innerHTML="<h2>Failed to Load Carts</h2>";
console.error(error);

}

}

function displayCarts(carts){

cartsContainer.innerHTML="";

if(carts.length===0){
    cartsContainer.innerHTML="<h2>No Data Found</h2>";
    return;
}

carts.forEach(cart=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`

<h2>User ID : ${cart.userId}</h2>

<p><strong>Total Products :</strong> ${cart.totalProducts}</p>

<p><strong>Total Quantity :</strong> ${cart.totalQuantity}</p>

<p><strong>Total Price :</strong> $${cart.total}</p>

<p><strong>Discounted :</strong> $${cart.discountedTotal}</p>

`;

cartsContainer.appendChild(card);

});

}

function updateCarts(){

let carts=[...allCarts];

const search=searchInput.value;

if(search!=""){

carts=carts.filter(cart=>

cart.userId.toString().includes(search)

);

}

if(sortSelect.value==="low"){

carts.sort((a,b)=>a.total-b.total);

}

else if(sortSelect.value==="high"){

carts.sort((a,b)=>b.total-a.total);

}

displayCarts(carts);

}

searchInput.addEventListener("input",updateCarts);

sortSelect.addEventListener("change",updateCarts);

fetchCarts();
