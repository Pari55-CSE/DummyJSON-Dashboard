const loader = document.getElementById("loader");
const productsContainer = document.getElementById("productsContainer");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sort");

let allProducts = [];

async function fetchProducts() {

    try{
        loader.style.display = "block";

        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();

        // Temporary delay for testing
        await new Promise(resolve => setTimeout(resolve, 1000));

        allProducts = data.products;

        loader.style.display = "none";
        
        updateProducts();

    }catch(error){
        
        loader.style.display = "none";
        productsContainer.innerHTML="<h2>Failed to Load Products</h2>";
        console.error(error);

    }

}

function displayProducts(products){

    productsContainer.innerHTML="";

    if(products.length===0){
    productsContainer.innerHTML="<h2>No Data Found</h2>";
    return;
}

    products.forEach(product=>{

        const card=document.createElement("div");

        card.className="card";

        card.innerHTML=`

        <img src="${product.thumbnail}" alt="${product.title}">

        <h2>${product.title}</h2>

        <p><strong>Price:</strong> $${product.price}</p>

        <p><strong>Rating:</strong> ⭐ ${product.rating}</p>

        <p><strong>Brand:</strong> ${product.brand}</p>

        <p><strong>Category:</strong> ${product.category}</p>

        `;

        productsContainer.appendChild(card);

    });

}

function updateProducts(){

    let products=[...allProducts];

    const searchText=searchInput.value.toLowerCase();

    products=products.filter(product=>
        product.title.toLowerCase().includes(searchText)
    );

    if(categoryFilter.value!="all"){

        products=products.filter(product=>
            product.category===categoryFilter.value
        );

    }

    if(sortSelect.value==="low"){

        products.sort((a,b)=>a.price-b.price);

    }

    else if(sortSelect.value==="high"){

        products.sort((a,b)=>b.price-a.price);

    }

    displayProducts(products);

}

searchInput.addEventListener("input",updateProducts);

categoryFilter.addEventListener("change",updateProducts);

sortSelect.addEventListener("change",updateProducts);

fetchProducts();