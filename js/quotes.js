const loader = document.getElementById("loader");
const quotesContainer=document.getElementById("quotesContainer");
const searchInput=document.getElementById("search");
const sortSelect=document.getElementById("sort");

let allQuotes=[];

async function fetchQuotes(){

try{

    loader.style.display = "block";

    const response=await fetch("https://dummyjson.com/quotes");
    const data=await response.json();

    // Temporary delay for testing
    await new Promise(resolve => setTimeout(resolve, 1000));

allQuotes=data.quotes;

loader.style.display = "none";

updateQuotes();

}catch(error){

loader.style.display = "none";
quotesContainer.innerHTML="<h2>Failed to Load Quotes</h2>";
console.error(error);

}

}

function displayQuotes(quotes){

quotesContainer.innerHTML="";

if(quotes.length===0){
    quotesContainer.innerHTML="<h2>No Data Found</h2>";
    return;
}

quotes.forEach(quote=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`

<h3>"${quote.quote}"</h3>

<p><strong>Author :</strong> ${quote.author}</p>

`;

quotesContainer.appendChild(card);

});

}

function updateQuotes(){

let quotes=[...allQuotes];

const search=searchInput.value.toLowerCase();

quotes=quotes.filter(quote=>

quote.author.toLowerCase().includes(search)

);

if(sortSelect.value==="az"){

quotes.sort((a,b)=>

a.author.localeCompare(b.author)

);

}

else if(sortSelect.value==="za"){

quotes.sort((a,b)=>

b.author.localeCompare(a.author)

);

}

displayQuotes(quotes);

}

searchInput.addEventListener("input",updateQuotes);
sortSelect.addEventListener("change",updateQuotes);

fetchQuotes();