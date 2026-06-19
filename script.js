const quotes = [
{
quote:"Success is not final, failure is not fatal: it is the courage to continue that counts.",
author:"Winston Churchill"
},
{
quote:"The best way to predict the future is to create it.",
author:"Peter Drucker"
},
{
quote:"Believe you can and you're halfway there.",
author:"Theodore Roosevelt"
},
{
quote:"Dream big and dare to fail.",
author:"Norman Vaughan"
},
{
quote:"Your time is limited, don't waste it living someone else's life.",
author:"Steve Jobs"
},
{
quote:"Stay hungry. Stay foolish.",
author:"Steve Jobs"
},
{
quote:"The expert in anything was once a beginner.",
author:"Helen Hayes"
},
{
quote:"Knowledge is power.",
author:"Francis Bacon"
},
{
quote:"The future depends on what you do today.",
author:"Mahatma Gandhi"
},
{
quote:"Never stop learning because life never stops teaching.",
author:"Unknown"
},
{
quote:"The harder you work, the luckier you get.",
author:"Gary Player"
},
{
quote:"Don't watch the clock; do what it does. Keep going.",
author:"Sam Levenson"
},
{
quote:"Action is the foundational key to all success.",
author:"Pablo Picasso"
},
{
quote:"Small progress is still progress.",
author:"Unknown"
},
{
quote:"Work hard in silence, let success make the noise.",
author:"Frank Ocean"
},
{
quote:"Hard work beats talent when talent doesn't work hard.",
author:"Tim Notke"
},
{
quote:"Success starts with self-discipline.",
author:"Unknown"
},
{
quote:"Push yourself because no one else is going to do it for you.",
author:"Unknown"
},
{
quote:"Programming isn't about what you know; it's about what you can figure out.",
author:"Chris Pine"
},
{
quote:"First, solve the problem. Then, write the code.",
author:"John Johnson"
},
{
quote:"Code is like humor. When you have to explain it, it's bad.",
author:"Cory House"
},
{
quote:"Every accomplishment starts with the decision to try.",
author:"John F. Kennedy"
},
{
quote:"The only way to do great work is to love what you do.",
author:"Steve Jobs"
},
{
quote:"You miss 100% of the shots you don't take.",
author:"Wayne Gretzky"
},
{
quote:"Consistency is what transforms average into excellence.",
author:"Robin Sharma"
}
];

const quote = document.getElementById("quote");
const author = document.getElementById("author");
const newQuoteBtn = document.getElementById("newQuote");
const copyQuoteBtn = document.getElementById("copyQuote");

function generateQuote(){

    const randomIndex = Math.floor(Math.random() * quotes.length);

    quote.classList.remove("fade");
    author.classList.remove("fade");

    setTimeout(() => {

        quote.textContent = `"${quotes[randomIndex].quote}"`;
        author.textContent = `- ${quotes[randomIndex].author}`;

        quote.classList.add("fade");
        author.classList.add("fade");

    }, 100);
}

newQuoteBtn.addEventListener("click", generateQuote);

copyQuoteBtn.addEventListener("click", () => {

    const text = `${quote.textContent} ${author.textContent}`;

    navigator.clipboard.writeText(text);

    copyQuoteBtn.textContent = "Copied!";

    setTimeout(() => {
        copyQuoteBtn.textContent = "Copy Quote";
    }, 1500);

});

generateQuote();