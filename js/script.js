let pets = [
    {name: 'Milo', type: 'cat', age: '2 years', description: 'A playful and affectionate tabby cat.'},
    {name: 'Bella', type: 'dog', age: '3 years', description: 'A friendly and energetic Labrador Retriever.'},
    {name: 'Luna', type: 'cat', age: '1 year', description: 'A curious and adventurous Siamese cat.'},
    {name: 'Max', type: 'dog', age: '4 years', description: 'A loyal and protective German Shepherd.'},
    {name: 'Oliver', type: 'cat', age: '5 years', description: 'A calm and gentle Maine Coon cat.'},
    {name: 'Daisy', type: 'dog', age: '2 years', description: 'A sweet and playful Beagle.'}
]


function darkMode() {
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
}

function validateFormSubmit() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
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
    }
}

function savePII() {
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
}

darkMode();
validateFormSubmit();
savePII();
