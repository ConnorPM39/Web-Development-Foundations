
/* defining pets for dynamic filter */
const pets = [
    {name: 'Milo', type: 'cats', age: '2 years', description: 'A playful and affectionate tabby cat.'},
    {name: 'Bella', type: 'dogs', age: '3 years', description: 'A friendly and energetic Labrador Retriever.'},
    {name: 'Luna', type: 'cats', age: '1 year', description: 'A curious and adventurous Siamese cat.'},
    {name: 'Max', type: 'dogs', age: '4 years', description: 'A loyal and protective German Shepherd.'},
    {name: 'Oliver', type: 'cats', age: '5 years', description: 'A calm and gentle Maine Coon cat.'},
    {name: 'Daisy', type: 'dogs', age: '2 years', description: 'A sweet and playful Beagle.'}
]


/* defining rules for the contact form validation */
const rules = {
    full_name: {
        required: true,
        minLength: 2,
        messages: {
            required: 'Please enter your full name.',
            minLength: 'Your name must be at least 2 characters.'
        }
    },
    email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        messages: {
            required: 'Please enter your email address.',
            pattern: 'Please enter a valid email, like name@example.com.'
        }
    },
    tele: {
        required: false,
        pattern: /^[0-9]{3}-?[0-9]{3}-?[0-9]{4}$/,
        messages: {
            pattern: 'Please use the format 123-456-7890.',
        }
    }
};


/* Dark mode button and persistant storage to make sure it sticks */
function darkMode() {
    if (localStorage.getItem('dark-mode') === 'enabled') {
        document.body.classList.add('dark-mode');
    }

    const button = document.querySelector('#dark-mode-button');
    if (button) {
        updateDarkModeButton(button, document.body.classList.contains('dark-mode'));

        button.addEventListener('click', function() {
            const isDarkMode = document.body.classList.toggle('dark-mode');
            localStorage.setItem('dark-mode', isDarkMode ? 'enabled' : 'disabled');
            updateDarkModeButton(button, isDarkMode)
        });
    }
}

function updateDarkModeButton(button, isDark) {
    button.textContent = isDark ? 'Light mode' : 'Dark mode';
    button.setAttribute('aria-pressed', isDark ? 'true' : 'false');
}

/* Wiring the submit button so that it does validation and doesn't refresh to an empty page 
Also uses further defined validation functions below (showError, clearError, validateField) via validateForm */
function validateFormSubmit() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const isValid = validateForm();
        if (isValid) {
            console.log('Form submission successful', event);
            showValidSubmit(contactForm);
        }
        else {
            console.log('Form submission prevented due to validation errors', event);
        }
        
        });
    }
}


/* Saves the information put in the contact form within session storage */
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


/* Uses the defined pet list to create cards with each pets info */
function renderPets(list) {
    const petList = document.getElementById('pet-list');
    if (!petList) return;

    petList.innerHTML = '';
    list.forEach(pet => {
        const petCard = document.createElement('div');
        petCard.classList.add('card');
        petCard.innerHTML = `
            <h3>${pet.name}</h3>
            <p>Age: ${pet.age}</p>
            <p>${pet.description}</p>
        `;
        petList.appendChild(petCard);
    });
}


/* This and the next two are the creation and wiring of the filter buttons for the pet cards */
function filterPets(type) {
    const filteredPets = type === 'all' ? pets : pets.filter(pet => pet.type === type);
    renderPets(filteredPets);
    setActiveFilterButton(type);
    localStorage.setItem('pet-filter', type);
}

function setActiveFilterButton(type) {
    const buttons = document.querySelectorAll('#pet-filter-buttons [data-filter]');
    buttons.forEach(button => {
        const isMatch = button.dataset.filter === type;
        button.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
        button.classList.toggle('active', isMatch);
    });
}

function initPetFilterButtons() {
    const buttons = document.querySelectorAll('#pet-filter-buttons [data-filter]');
    if (!buttons.length) return;
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const type = this.dataset.filter;
            filterPets(type);
        });
    });
    const savedFilter = localStorage.getItem('pet-filter') || 'all';
    filterPets(savedFilter);
}


/* This and the next two are filter buttons for the different programs on the service page */
function filterProgram(program) {
    const sections = document.querySelectorAll('#program-panels [data-panel]');
    sections.forEach(section => {
        const isMatch = section.dataset.panel === program;
        section.classList.toggle('active', isMatch);
    });
    localStorage.setItem('program-tab', program);
    setActiveProgramButton(program);
}

function setActiveProgramButton(program) {
    const buttons = document.querySelectorAll('#program-filter-buttons [data-program]');
    if (!buttons.length) return;
    buttons.forEach(button => {
        const isMatch = button.dataset.program === program;
        button.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
        button.classList.toggle('active', isMatch);
    });

}

function initProgramTabs() {
    const buttons = document.querySelectorAll('#program-filter-buttons [data-program]');
    if (!buttons.length) return;
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const program = this.dataset.program;
            filterProgram(program);
        });
    });
    const savedProgram = localStorage.getItem('program-tab') || 'adoption';
    filterProgram(savedProgram);
}


/* This takes the saved value from the program panel and auto selects the radio button on Contacts */
function prefillInterest() {
    const savedProgram = localStorage.getItem('program-tab');
    const interestField = document.querySelector(`#aoi_${savedProgram}`);
    if (!interestField) return;
    interestField.checked = true;

}


/* This and the next one listend to the radio buttons on Contacts and show a hidden field for Volunteer */
function showVolunteerInfo() {
    const volunteerRadio = document.getElementById('aoi_volunteer');
    const volunteerFieldset = document.getElementById('volunteerInfo');
    if (!volunteerRadio || !volunteerFieldset) return;
    volunteerFieldset.classList.toggle('hidden', !volunteerRadio.checked);
}

function initInterestRadios() {
    const radios = document.querySelectorAll('input[name="aoi"]');
    if (!radios.length) return;

    radios.forEach(radio => {
        radio.addEventListener('change', showVolunteerInfo);
    });
    showVolunteerInfo();
}


/* This and next two use defined validation rules at top to confirm inputs are matched correction in Contacts*/
function showError(id, message) {
    const issueArea = document.getElementById(`${id}-error`);
    if (!issueArea) return;
    issueArea.textContent = message;

    const input = document.getElementById(id);
    if (input) input.classList.add('invalid');
}

function clearError(id) {
    const issueArea = document.getElementById(`${id}-error`);
    if (!issueArea) return;
    issueArea.textContent = "";

    const input = document.getElementById(id);
    if (input) input.classList.remove('invalid');
}

function validateField(id) {
    const value = document.getElementById(id).value.trim();
    const rule = rules[id];

    if (rule.required && !value) {
        showError(id, rule.messages.required);
        return false;
    }

    if (!value) {
        clearError(id);
        return true;
    }

    if (rule.minLength && value.length < rule.minLength) {
        showError(id, rule.messages.minLength);
        return false;
    }

    if (rule.pattern && !rule.pattern.test(value)) {
        showError(id, rule.messages.pattern);
        return false;
    }

    clearError(id);
    return true;

}


/* This confirms there is an interest selected before continuing with error checking */
function validateInterest() {
    const checked  = document.querySelector('input[name="aoi"]:checked');
    if (!checked) {
        showError('aoi', 'Please choose an area of interest.');
        return false;
    }
    clearError('aoi');
    return true;
}


/* Is used in validateFormSubmit
    Calls upon validateField(id) which does the full input field validation
        This function also calls upon functions that do dynamic error messaging
    Calls upon validateInterest() which makes sure an interest is chosen */
function validateForm() {
    let isValid = true;
    for (const id in rules) {
        if (!validateField(id)) {
            isValid = false;
        }
    }
    if (!validateInterest()) {
        isValid = false;
    }
    return isValid;
}


/* This function checks the input field validation at every input */
function liveValidation () {
    for (const id in rules) {
        const input = document.getElementById(id);
        if (!input) continue;
        
        /* This comment is just for me so I don't forget,
            'blur' is when they click out of field, so this part checks for every input and upon exit */
        input.addEventListener('blur', () => validateField(id));
        input.addEventListener('input', () => {
            if (input.classList.contains('invalid')) {
                validateField(id);
            }

        });
    }
    const radioInput = document.querySelectorAll('input[name="aoi"]');
    radioInput.forEach(radio => {
        radio.addEventListener('change', validateInterest);
    });    
}


/* This function provides thank you message and clears input fields
    the form is set to save to a place that doesn't exist so this is needed */
function showValidSubmit(form) {
    const name = document.getElementById('full_name').value.trim();
    const successMessage = document.getElementById('form-success');
    successMessage.textContent = `Thank you, ${name}! We will reach back out to you as soon as possible.`;

    const fields = ['full_name', 'email', 'tele', 'city'];
    fields.forEach(field => {
        sessionStorage.removeItem(`contactForm_${field}`);
        });
    form.reset();
    showVolunteerInfo();
}

darkMode();
validateFormSubmit();
savePII();
initPetFilterButtons();
initProgramTabs();
prefillInterest();
initInterestRadios();
liveValidation();
