const pets = [
    {name: 'Milo', type: 'cats', age: '2 years', description: 'A playful and affectionate tabby cat.'},
    {name: 'Bella', type: 'dogs', age: '3 years', description: 'A friendly and energetic Labrador Retriever.'},
    {name: 'Luna', type: 'cats', age: '1 year', description: 'A curious and adventurous Siamese cat.'},
    {name: 'Max', type: 'dogs', age: '4 years', description: 'A loyal and protective German Shepherd.'},
    {name: 'Oliver', type: 'cats', age: '5 years', description: 'A calm and gentle Maine Coon cat.'},
    {name: 'Daisy', type: 'dogs', age: '2 years', description: 'A sweet and playful Beagle.'}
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

function prefillInterest() {
    const savedProgram = localStorage.getItem('program-tab');
    const interestField = document.querySelector(`#aoi_${savedProgram}`);
    if (!interestField) return;
    interestField.checked = true;

}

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

darkMode();
validateFormSubmit();
savePII();
initPetFilterButtons();
initProgramTabs();
prefillInterest();
initInterestRadios();
