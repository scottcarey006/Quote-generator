let btn = document.getElementById('btn');
let output = document.getElementById('output');
let quotes = [
    `"First, solve the problem. Then, write the code." – John Johnson`,
    `"JavaScript is the only language that people feel they can write before they learn it." – Douglas Crockford`,
    `"Code is like humor. When you have to explain it, it’s bad." – Cory House`,
    `"Fix the cause, not the symptom." – Steve Maguire`,
    `"Simplicity is the soul of efficiency." – Austin Freeman`,
    `"The secret of getting ahead is getting started." – Mark Twain`,
    `"It always seems impossible until it's done." – Nelson Mandela`,
    `"Quality is not an act, it is a habit." – Aristotle`,
    `"Your time is limited, so don't waste it living someone else's life." – Steve Jobs`,
    `"The best way to predict the future is to invent it." – Alan Kay`
];

btn.addEventListener('click' , function(){
    var randomQuote = quotes[Math.floor(Math.random() * quotes.length)]
    output.innerHTML = randomQuote;
})