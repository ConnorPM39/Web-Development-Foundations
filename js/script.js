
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
