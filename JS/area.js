const homeSection = document.querySelector('.home-section');
const categorySection = document.querySelector('.category-section');
const searchSection = document.querySelector('.search-section');
const contactSection = document.querySelector('.contact-section');
const areaSection = document.querySelector('.area-section');
const ingredientsSection = document.querySelector('.ingredients-section');

import { getApiAreas, getApiByAreas, getApiByAreasId } from "./test-code.js";
import { displayAreasData, showAreaMeals, displayAreaDataId } from "./display.js";

const rowAreaInputs = document.getElementById('rowAreaInputs');
const rowAreaMeals = document.getElementById('rowAreaMeals');
const rowAreaDataIdMeals = document.getElementById('rowAreaDataIdMeals');

//===================== Show Areas Section =====================//
const spinner = document.querySelector('.spinner');
export async function getArea() {
    spinner.classList.remove('d-none');
    spinner.classList.add('d-flex');

    homeSection.classList.replace('d-block', 'd-none');
    categorySection.classList.replace('d-block', 'd-none');
    contactSection.classList.replace('d-block', 'd-none');
    searchSection.classList.replace('d-block', 'd-none');
    ingredientsSection.classList.replace('d-block', 'd-none');
    areaSection.classList.replace('d-none', 'd-block');

    const areas = await getApiAreas(); // انتظار البيانات
    displayAreasData(areas);
    attachAreaClick();

    spinner.classList.remove('d-flex');
    spinner.classList.add('d-none');
}
//===================== Click on Area to Show Meals =====================//
function attachAreaClick() {
    const area = document.querySelectorAll('.area-card');
    area.forEach(cat => {
        cat.addEventListener('click', async function () {
            spinner.classList.remove('d-none');
            spinner.classList.add('d-flex');

            const catName = this.querySelector('h3').textContent;
            rowAreaInputs.classList.add('d-none');
            rowAreaMeals.classList.remove('d-none');

            await getApiByAreas(catName);
            showAreaMeals();
            attachMealClickInArea();

            spinner.classList.remove('d-flex');
            spinner.classList.add('d-none');
        });
    });
}

//===================== Click on Meal to Show Details =====================//
function attachMealClickInArea() {
    const meals = document.querySelectorAll('.meal-card');
    meals.forEach(meal => {
        meal.addEventListener('click', async function () {
            spinner.classList.remove('d-none');
            spinner.classList.add('d-flex');

            const mealId = this.dataset.id;
            await getApiByAreasId(mealId);
            displayAreaDataId();

            rowAreaMeals.classList.add('d-none');
            rowAreaDataIdMeals.classList.remove('d-none');

            spinner.classList.remove('d-flex');
            spinner.classList.add('d-none');

            const closeBtnArea = rowAreaDataIdMeals.querySelector('.close');
            closeBtnArea?.addEventListener('click', () => {
                rowAreaDataIdMeals.classList.add('d-none');
                rowAreaMeals.classList.remove('d-none');
            });
        });
    });
}

