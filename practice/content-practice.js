const heading = document.getElementById('title');
heading.textContent = 'Updated Title';
const message = document.getElementById('message');
message.textContent = 'This message was changed by JavaScript.';

const news = document.getElementById('news');
news.innerHTML = `
    <h2>Latest Updates</h2>
    <p>Check back soon for news.</p>
    `;

const image = document.getElementById('photo');
const alt = image.getAttribute('alt');
console.log(alt);
image.setAttribute('alt', 'A playful kitten');

const button = document.getElementById('action-button');
console.log(button.dataset.action);
button.dataset.target = 'form2';