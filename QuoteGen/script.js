let btn = document.querySelector("#genBtn");
let body = document.querySelector("body");
let Quote = document.querySelector("#quote");
url = "https://dummyjson.com/quotes/random";
let data;
async function getQuote() {
  let rawData = await fetch(url);
  data = await rawData.json();
}

btn.addEventListener("click", async () => {
  for (let i = 0; i < 30; i++) {
    await getQuote();
    let quoteCard = document.createElement("div");
    quoteCard.innerHTML += `
<h3> Quote: ${data.quote} </h3>
<h5>Author: ${data.author}</h5>
`;
    quoteCard.style.border = "2px solid white";
    quoteCard.style.borderRadius = "10px";
    quoteCard.style.width = "300px";
    quoteCard.style.height = "auto";
    quoteCard.style.padding = "10px";
    quoteCard.style.margin = "5px";
    Quote.append(quoteCard);
  }
});
