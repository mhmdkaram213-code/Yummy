//===================== IMPORTS =====================//
import { getApiCategories, getApiByCategory, getApiByCategoryId } from "./test-code.js";
import { displayCategoryData, showCategoryMeals, displayCategoryDataId } from "./display.js";

export const homeSection = document.querySelector('.home-section');
export const categorySection = document.querySelector('.category-section');
export const searchSection = document.querySelector('.search-section');
export const contactSection = document.querySelector('.contact-section');
export const areaSection = document.querySelector('.area-section');
export const ingredientsSection = document.querySelector('.ingredients-section');
const rowCategories = document.getElementById('rowCategories');
const rowCategoryMeals = document.getElementById('rowCategoryMeals');
const rowCategoryDataIdMeals = document.getElementById('rowCategoryDataIdMeals');

//===================== Show Categories Section =====================//
const spinner = document.querySelector('.spinner');
export async function getCategory() {
    spinner.classList.remove('d-none');
    spinner.classList.add('d-flex');
    homeSection.classList.replace('d-block', 'd-none');
    categorySection.classList.replace('d-none', 'd-block');
    contactSection.classList.replace('d-block', 'd-none');
    searchSection.classList.replace('d-block', 'd-none');
    areaSection.classList.replace('d-block', 'd-none');
    ingredientsSection.classList.replace('d-block', 'd-none');
    const categories = await getApiCategories(); 
    displayCategoryData(categories);
    attachCategoryClick();
    spinner.classList.remove('d-flex');
    spinner.classList.add('d-none');
}
//===================== Click on Category to Show Meals =====================//
function attachCategoryClick() {
    const categories = document.querySelectorAll('.group');
    categories.forEach(cat => {
        cat.addEventListener('click', async function () {
            spinner.classList.remove('d-none');
            spinner.classList.add('d-flex');

            const catName = this.querySelector('h3').textContent;
            rowCategories.classList.add('d-none');
            rowCategoryMeals.classList.remove('d-none');

            await getApiByCategory(catName);
            showCategoryMeals();
            attachMealClickInCategory();

            spinner.classList.remove('d-flex');
            spinner.classList.add('d-none');
        });
    });
}

//===================== Click on Meal to Show Details =====================//
function attachMealClickInCategory() {
    const meals = document.querySelectorAll('.meal-card');
    meals.forEach(meal => {
        meal.addEventListener('click', async function () {
            spinner.classList.remove('d-none');
            spinner.classList.add('d-flex');

            const mealId = this.dataset.id;
            await getApiByCategoryId(mealId);
            displayCategoryDataId();

            rowCategoryMeals.classList.add('d-none');
            rowCategoryDataIdMeals.classList.remove('d-none');

            spinner.classList.remove('d-flex');
            spinner.classList.add('d-none');

            const closeBtn = rowCategoryDataIdMeals.querySelector('.close');
            closeBtn?.addEventListener('click', () => {
                rowCategoryDataIdMeals.classList.add('d-none');
                rowCategoryMeals.classList.remove('d-none');
            });
        });
    });
}
