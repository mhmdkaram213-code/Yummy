//================== IMPORTS ==================//
import { getApi, getApiId, searchApiByName, searchApiByLetterName } from "./test-code.js";
import { displayData, displayDataId, displaySearchData, displaySearchDataId } from "./display.js";
import { getSearch, getSearchByName, getSearchByLetterName, searchNameInput, searchLetterNameInput } from "./search.js";
import { validationInputs, checkAllValid, clearInputs, submitBtn } from "./contact-us.js";
import { getCategory } from "./category.js";
import { getArea } from "./area.js";
import { getIngredients } from "./ingredients.js";

//================== SIDEBAR TOGGLE ==================//
const openIcon = document.querySelector('.open-icon');
const closeIcon = document.querySelector('.close-icon');
const sidebarBrown = document.querySelector('.sidebar-brown');

openIcon.addEventListener('click', () => {
  sidebarBrown.classList.add('active');
  sidebarBrown.classList.add('d-flex');
  openIcon.classList.add('d-none');
  closeIcon.classList.remove('d-none');
});

closeIcon.addEventListener('click', () => {
  sidebarBrown.classList.remove('active');
  sidebarBrown.classList.add('none');
  openIcon.classList.remove('d-none');
  closeIcon.classList.add('d-none');
});

//================== NAVBAR ACTIVE LINK ==================//
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        showSection(link.id);
    });
});

function showSection(linkId) {
    const sections = {
        homeLink: '.home-section',
        searchLink: '.search-section',
        categoriesLink: '.category-section',
        areaLink: '.area-section',
        ingredientsLink: '.ingredients-section',
        contactLink: '.contact-section'
    };

    Object.values(sections).forEach(sel => {
        const sec = document.querySelector(sel);
        if (!sec.classList.contains('d-none')) sec.classList.replace('d-block','d-none');
    });

    const section = document.querySelector(sections[linkId]);
    section.classList.replace('d-none','d-block');
}

//================== API START ==================//
const spinner = document.querySelector('.spinner');

async function startApi() {
  spinner.classList.remove('d-none');
  spinner.classList.add('d-flex');
  await getApi();
  displayData();
  attachMealClick();
  spinner.classList.remove('d-flex');
  spinner.classList.add('d-none');
}

document.addEventListener('DOMContentLoaded', () => {
  startApi();
});

//================== CLICK ON MEAL ==================//
async function apiDataId(id) {
    await getApiId(id);
    displayDataId();
}

function attachMealClick() {
    const meals = document.querySelectorAll('.meal-card');
    meals.forEach(meal => {
        meal.addEventListener('click', async function () {
            const id = this.dataset.id;
            spinner.classList.remove('d-none');
            spinner.classList.add('d-flex');

            await Promise.all([
                apiDataId(id),
                new Promise(resolve => setTimeout(resolve, 1000))
            ]);

            spinner.classList.remove('d-flex');
            spinner.classList.add('d-none');

            document.querySelector('.home-section').classList.replace('d-block','d-none');
            document.querySelector('.details-section').classList.replace('d-none','d-block');
            
        });
    });
}

//================== SEARCH SYSTEM ==================//
document.getElementById('searchLink').addEventListener('click', getSearch);

searchNameInput.addEventListener('keyup', async () => {
    const name = getSearchByName();
    if(!name) return;
    spinner.classList.remove('d-none');
    spinner.classList.add('d-flex');

    await searchApiByName(name);
    displaySearchData();
    attachMealClickSearch();

    spinner.classList.remove('d-flex');
    spinner.classList.add('d-none');
});

searchLetterNameInput.addEventListener('keyup', async () => {
    const letter = getSearchByLetterName();
    if(!letter) return;
    spinner.classList.remove('d-none');
    spinner.classList.add('d-flex');

    await searchApiByLetterName(letter.charAt(0));
    displaySearchData();
    attachMealClickSearch();

    spinner.classList.remove('d-flex');
    spinner.classList.add('d-none');
});

function attachMealClickSearch() {
    const meals = document.querySelectorAll('.meal-card');
    meals.forEach(meal => {
        meal.addEventListener('click', async function() {
            const id = this.dataset.id;
            spinner.classList.remove('d-none');
            spinner.classList.add('d-flex');

            const mealData = await getApiId(id);
            displaySearchDataId(mealData[0]);
            document.getElementById('rowSearchResults').classList.add('d-none');
            document.getElementById('rowSearchDetails').classList.remove('d-none');

            spinner.classList.remove('d-flex');
            spinner.classList.add('d-none');
        });
    });
}

//================== CATEGORY, AREA, INGREDIENTS ==================//
document.getElementById('categoriesLink').addEventListener('click', e => { e.preventDefault(); getCategory(); });
document.getElementById('areaLink').addEventListener('click', e => { e.preventDefault(); getArea(); });
document.getElementById('ingredientsLink').addEventListener('click', e => { e.preventDefault(); getIngredients(); });

//================== CONTACT US ==================//
const allInputs = document.querySelectorAll('.contact-section input');
allInputs.forEach(input => input.addEventListener('input', () => { validationInputs(input); checkAllValid(); }));
submitBtn.addEventListener("click", clearInputs);


//==================  FINISH  ==================//