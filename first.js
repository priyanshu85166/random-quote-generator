const quotes = [
    "Good Morning",
    "Good Afternoon",
    "Good evenning",
];

const button = document.querySelector('button');
const quote = document.querySelector('h1');

button.addEventListener('click', () => {
    console.log('button clicked');
    const index = Math.floor(Math.random() * 3);
    console.log('index', index);
    quote.textContent = quotes[index];
})


