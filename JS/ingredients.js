const homeSection = document.querySelector('.home-section');
const categorySection = document.querySelector('.category-section');
const searchSection = document.querySelector('.search-section');
const contactSection = document.querySelector('.contact-section');
const areaSection = document.querySelector('.area-section');
const ingredientsSection = document.querySelector('.ingredients-section');

import {
    getApiIngredients,
    getApiByIngredients,
    getApiByIngredientsId
} from "./test-code.js";

import {
    displayIngredientsData,
    showIngredientsMeals,
    displayIngredientsDataId
} from "./display.js";

const rowIngredientsInputs = document.getElementById('rowIngredientsInputs');
const rowIngredientsMeals = document.getElementById('rowIngredientsMeals');
const rowIngredientsDataIdMeals = document.getElementById('rowIngredientsDataIdMeals');

//===================== Show Ingredients Section =====================//
const spinner = document.querySelector('.spinner');
export async function getIngredients() {
    spinner.classList.remove('d-none');
    spinner.classList.add('d-flex');
    homeSection.classList.replace('d-block', 'd-none');
    categorySection.classList.replace('d-block', 'd-none');
    contactSection.classList.replace('d-block', 'd-none');
    searchSection.classList.replace('d-block', 'd-none');
    areaSection.classList.replace('d-block', 'd-none');
    ingredientsSection.classList.replace('d-none', 'd-block');
    const ingredients = await getApiIngredients();
    displayIngredientsData(ingredients);
    attachIngredientsClick();
    spinner.classList.remove('d-flex');
    spinner.classList.add('d-none');
}
//===================== Click Ingredient Card =====================//
function attachIngredientsClick() {
    const ingredientCards = document.querySelectorAll('.ingredient-card');

    ingredientCards.forEach(card => {
        card.addEventListener('click', async function () {
            spinner.classList.remove('d-none');
            spinner.classList.add('d-flex');

            const ingredientName = this.querySelector('h3').textContent;
            rowIngredientsInputs.classList.add('d-none');
            rowIngredientsMeals.classList.remove('d-none');

            await getApiByIngredients(ingredientName);
            showIngredientsMeals();
            attachMealClickInIngredients();

            spinner.classList.remove('d-flex');
            spinner.classList.add('d-none');
        });
    });
}

//===================== Click Meal Card =====================//
function attachMealClickInIngredients() {
    const meals = document.querySelectorAll('.meal-card');
    meals.forEach(mealCard => {
        mealCard.addEventListener('click', async function () {
            spinner.classList.remove('d-none');
            spinner.classList.add('d-flex');

            const mealId = this.dataset.id;
            await getApiByIngredientsId(mealId);
            displayIngredientsDataId();
            rowIngredientsMeals.classList.add('d-none');
            rowIngredientsDataIdMeals.classList.remove('d-none');

            spinner.classList.remove('d-flex');
            spinner.classList.add('d-none');

            attachCloseBtn();
        });
    });
}


//===================== Close Button =====================//
function attachCloseBtn() {
    const closeBtn = document.querySelector('#rowIngredientsDataIdMeals .close');

    if (!closeBtn) return;

    closeBtn.addEventListener('click', () => {
        rowIngredientsDataIdMeals.classList.add('d-none');
        rowIngredientsMeals.classList.remove('d-none');
    });
}