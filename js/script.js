
if (localStorage.getItem('dark-mode') === 'enabled') {
    document.body.classList.add('dark-mode');
}


const button = document.querySelector('#dark-mode-button');
if (button) {
    button.addEventListener('click', function() {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    localStorage.setItem('dark-mode', isDarkMode ? 'enabled' : 'disabled');
});
}

const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const isValid = validateForm();
    if (isValid) {
        console.log('Form submission successful', event);
        contactForm.submit();
    }
    else {
        console.log('Form submission prevented due to validation errors', event);
    }
    
});



async function loadUserData() {
    const response = await fetch('data/users.json');
    if (!response.ok) {
        console.error('Error loading user data');
        return [];
    }
    const users = await response.json();
    console.log('Number of users:', users.length);
    return users;
}

const users = await loadUserData();

fetch('data/team.json')
.then(response => {
    if (!response.ok) throw new Error('HTTP error: ' + response.status);        
    return response.json();
})
.then(team => {
    const teamMember = document.getElementById('team-member');

    team.forEach(member => {
        const item = document.createElement('li');
        item.textContent = `${member.name} - ${member.role}`;
        teamMember.appendChild(item);
        console.log(`Team member: ${member.name}, Role: ${member.role}`);
    });
})
.catch(error => {
    console.error('Error loading team data:', error);
});


const books = ["JavaScript Basics", "CSS Mastery", "HTML Fundamentals"];

const bookList = books.map(book => `<li>${book}</li>`).join('');
document.getElementById('book-list').innerHTML = `<ol>${bookList}</ol>`;


const user = { name: "Alex Chen", isAdmin: true };
const userRoleText = user.isAdmin ? "Admin" : "Normal User";
const userRoleClass = user.isAdmin ? "admin" : "normal-user";

function determineAdmin(user) {
    return `
    <h3>User Role List</h3>
    <p class="${userRoleClass}">User: ${user.name}, Role: ${userRoleText}</p>
    `;    
}

const fields = ['full_name', 'email', 'tele', 'city'];

for (const id of fields) {
    const input = document.getElementById(id);
    if (!input) continue;

    const saved = sessionStorage.getItem(`contactForm_${id}`);
    if (saved) input.value = saved;

    input.addEventListener('input', function() {
        sessionStorage.setItem(`contactForm_${id}`, input.value);
    });
}