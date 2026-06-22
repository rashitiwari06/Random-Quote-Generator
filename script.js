const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const categoryElement = document.getElementById("category");
const newQuoteBtn = document.getElementById("newQuote");
const copyQuoteBtn = document.getElementById("copyQuote");

const colors = [
    "#FFD6E0",
    "#FFEAA7",
    "#81ECEC",
    "#A29BFE",
    "#FAB1A0",
    "#55EFC4"  
];

async function getQuote() {
    try{
         quoteElement.innerText = "Loading quote...";
         authorElement.innerText = "";

         let category = categoryElement.value ;
         let url = "https://dummyjson.com/quotes/random";

         if(category){
            url += `?tags=${category}`;
         }

         const response = await fetch(url);
         const data = await response.json();

         quoteElement.innerText = `"${data.quote}"`;
         authorElement.innerText = `- ${data.author}`;

         const randomColor = colors[Math.floor(Math.random() * colors.length)];

         document.body.style.backgroundColor = randomColor;
         
    }  catch(error){
        quoteElement.innerText = "Failed to fetch quote.Please try again.";
        authorElement.innerText = "";
    }
}

newQuoteBtn.addEventListener("click",getQuote);
copyQuoteBtn.addEventListener("click",() => {
    const text = quoteElement.innerText + " " + authorElement.innerText;

    navigator.clipboard.writeText(text);

    alert("Quote copied!");
})

getQuote();