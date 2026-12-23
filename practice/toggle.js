const tipButton = document.getElementById('reveal');
const tip = document.getElementById('tip');
tipButton.addEventListener('click', function(event) {
    tip.classList.toggle('hidden');
    console.log(event);
});

const aHeader = document.querySelectorAll('.accordion-header');
const aItems = document.querySelectorAll('.accordion-item');

const header1 = aHeader[0];
const header2 = aHeader[1];
const item1 = aItems[0];
const item2 = aItems[1];

header1.addEventListener('click', function(event) {
    const isActive = item1.classList.contains('active');

    item1.classList.remove('active');
    item2.classList.remove('active');

    if (!isActive) {
        item1.classList.add('active');
    }
});

header2.addEventListener('click', function(event) {
    const isActive = item2.classList.contains('active');

    item1.classList.remove('active');
    item2.classList.remove('active');

    if (!isActive) {
        item2.classList.add('active');
    }
});

const btnHTML = document.querySelector('[data-tab="html"]');
const btnCSS = document.querySelector('[data-tab="css"]');
const btnJS = document.querySelector('[data-tab="js"]');

const panelHTML = document.getElementById('html');
const panelCSS = document.getElementById('css');
const panelJS = document.getElementById('js');

function clearTabs() {
    btnHTML.classList.remove('active');
    btnCSS.classList.remove('active');
    btnJS.classList.remove('active');

    panelHTML.classList.remove('active');
    panelCSS.classList.remove('active');
    panelJS.classList.remove('active');
}

btnHTML.addEventListener('click', function(event) {
    clearTabs();
    btnHTML.classList.add('active');
    panelHTML.classList.add('active');
    console.log(event);
});

btnCSS.addEventListener('click', function(event) {
    clearTabs();
    btnCSS.classList.add('active');
    panelCSS.classList.add('active');
    console.log(event);
}); 

btnJS.addEventListener('click', function(event) {
    clearTabs();
    btnJS.classList.add('active');
    panelJS.classList.add('active');
    console.log(event);
}); 