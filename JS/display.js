import { allData } from "./test-code.js";

//===================== Display All Meals =====================//
export function displayData() {
    const row = document.getElementById('rowHomeData');
    if (!allData || allData.length === 0) {
        row.innerHTML = `<h2 class="text-white text-center">No Results Found</h2>`;
        return;
    }
    let cartona = '';
    allData.forEach(meal => {
        cartona += `
        <div class="col-md-3">
            <div class="group position-relative overflow-hidden meal-card" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" class="w-100 rounded-4" alt="">
                <div class="layer bg-white w-100 h-100 ps-2 d-flex justify-content-start align-items-center fa-2x fw-bold rounded-4">
                    ${meal.strMeal}
                </div>
            </div>
        </div>`;
    });
    row.innerHTML = cartona;
}

//===================== Display Meal Details =====================//
export function displayDataId() {
    const rowDetails = document.getElementById('rowDetailsData');
    if (!rowDetails) return;

    if (!allData || allData.length === 0) {
        rowDetails.innerHTML = "<h2 class='text-white'>No Data Found</h2>";
        return;
    }

    const meal = allData[0];
    let cartona = `
        <div class="col-md-4">
            <img src="${meal.strMealThumb}" class="w-100 rounded-4" alt="">
            <h2 class="text-white">${meal.strMeal}</h2>
        </div>
        <div class="col-md-8">
            <div>
                <div class='d-flex justify-content-between align-items-center'>
                    <h2>Instructions</h2>
                    <i class='close fa-solid fa-x fa-2x mb-5 ms-5'></i>
                </div>
                <p>${meal.strInstructions}</p>
                <h3><span class="fw-bolder">Area : </span>${meal.strArea}</h3>
                <h3><span class="fw-bolder">Category : </span>${meal.strCategory}</h3>
                <h3>Recipes :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">`;

    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            cartona += `<li class="alert alert-info m-2 p-1">${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`;
        }
    }

    cartona += `</ul>
        <h3>Tags :</h3>
        <div class="mt-4">
            <a href="${meal.strSource}" class="btn btn-success">Source</a>
            <a href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
        </div>
    </div></div>`;

    rowDetails.innerHTML = cartona;

    const closeBtn = rowDetails.querySelector('.close');
    closeBtn?.addEventListener('click', () => {
        document.querySelector('.home-section').classList.replace('d-none', 'd-block');
        document.querySelector('.details-section').classList.replace('d-block', 'd-none');
    });
}

//===================== Display Search Results =====================//
export function displaySearchData() {
    const row = document.getElementById('rowSearchResults');
    if (!allData || allData.length === 0) {
        row.innerHTML = `<h2 class="text-white text-center">No Results Found</h2>`;
        return;
    }
    let cartona = '';
    allData.forEach(meal => {
        cartona += `
        <div class="col-md-3">
            <div class="group position-relative overflow-hidden meal-card" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" class="w-100 rounded-4" alt="">
                <div class="layer bg-white w-100 h-100 ps-2 d-flex justify-content-start align-items-center fa-2x fw-bold rounded-4">
                    ${meal.strMeal}
                </div>
            </div>
        </div>`;
    });
    row.innerHTML = cartona;
}

//===================== Display Search Meal Details =====================//
export function displaySearchDataId(meal) {
    const rowDetailsSearch = document.getElementById('rowSearchDetails');
    if (!rowDetailsSearch || !meal) {
        rowDetailsSearch.innerHTML = "<h2 class='text-white'>No Data Found</h2>";
        return;
    }

    let cartona = `
        <div class="col-md-4">
            <img src="${meal.strMealThumb}" class="w-100 rounded-4" alt="">
            <h2 class="text-white">${meal.strMeal}</h2>
        </div>
        <div class="col-md-8">
            <div class='text-white'>
                <div class='d-flex justify-content-between align-items-center'>
                    <h2>Instructions</h2>
                    <i class='close fa-solid fa-x fa-2x mb-5 ms-5'></i>
                </div>
                <p>${meal.strInstructions}</p>
                <h3><span class="fw-bolder">Area : </span>${meal.strArea}</h3>
                <h3><span class="fw-bolder">Category : </span>${meal.strCategory}</h3>
                <h3>Recipes :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">`;

    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            cartona += `<li class="alert alert-info m-2 p-1">${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`;
        }
    }

    cartona += `</ul>
        <h3>Tags :</h3>
        <div class="mt-4">
            <a href="${meal.strSource}" class="btn btn-success">Source</a>
            <a href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
        </div>
    </div></div>`;

    rowDetailsSearch.innerHTML = cartona;

    const closeBtnSearch = rowDetailsSearch.querySelector('.close');
    closeBtnSearch?.addEventListener('click', () => {
        document.getElementById('rowSearchResults').classList.remove('d-none');
        document.getElementById('rowSearchDetails').classList.add('d-none');
    });
}

//===================== Display Categories =====================//
export function displayCategoryData(categories) {
    const row = document.getElementById('rowCategories');
    if (!categories || categories.length === 0) {
        row.innerHTML = `<h2 class="text-white text-center">No Results Found</h2>`;
        return;
    }

    let cartona = '';
    categories.forEach(cat => {
        cartona += `
        <div class="col-md-3">
            <div class="group position-relative overflow-hidden category-card" data-id="${cat.idCategory}">
                <img src="${cat.strCategoryThumb}" class="w-100" alt="">
                <div class="layer bg-white d-flex flex-column justify-content-center align-items-center w-100 h-100 ps-2 fa-2x fw-bold rounded-4">
                    <h3 class="text-center">${cat.strCategory}</h3>
                    <p class="text-center">${cat.strCategoryDescription}</p>
                </div>
            </div>
        </div>`;
    });

    row.innerHTML = cartona;
}

// ===================== Display Meals By Category =====================
export function showCategoryMeals() {
    const row = document.getElementById('rowCategoryMeals');
    if (!allData || allData.length === 0) {
        row.innerHTML = `<h2 class="text-white text-center">No Results Found</h2>`;
        return;
    }

    let cartona = '';
    allData.forEach(meal => {
        cartona += `
        <div class="col-6 col-md-3 mb-4">
            <div class="group position-relative overflow-hidden meal-card" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" class="w-100 rounded-4" alt="${meal.strMeal}">
                <div class="layer bg-white w-100 h-100 ps-2 d-flex justify-content-center align-items-start fa-2x fw-bold rounded-4">
                    ${meal.strMeal}
                </div>
            </div>
        </div>`;
    });

    row.innerHTML = cartona;
}
//===================== Display Category Meal Details =====================//
export function displayCategoryDataId() {
    const rowDetailsCategory = document.getElementById('rowCategoryDataIdMeals');
    if (!rowDetailsCategory || !allData || allData.length === 0) {
        rowDetailsCategory.innerHTML = "<h2 class='text-white'>No Data Found</h2>";
        return;
    }
    const meal = allData[0];
    let cartona = `
        <div class="col-md-4">
            <img src="${meal.strMealThumb}" class="w-100 rounded-4" alt="">
            <h2 class="text-white">${meal.strMeal}</h2>
        </div>
        <div class="col-md-8">
            <div class='text-white'>
                <div class='d-flex justify-content-between align-items-center'>
                    <h2>Instructions</h2>
                    <i class='close fa-solid fa-x fa-2x mb-5 ms-5'></i>
                </div>
                <p>${meal.strInstructions}</p>
                <h3><span class="fw-bolder">Area : </span>${meal.strArea}</h3>
                <h3><span class="fw-bolder">Category : </span>${meal.strCategory}</h3>
                <h3>Recipes :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">`;
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            cartona += `<li class="alert alert-info m-2 p-1">${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`;
        }
    }
    cartona += `</ul>
        <h3>Tags :</h3>
        <div class="mt-4">
            <a href="${meal.strSource}" class="btn btn-success">Source</a>
            <a href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
        </div>
    </div></div>`;
    rowDetailsCategory.innerHTML = cartona;
    const closeBtnCategory = rowDetailsCategory.querySelector('.close');
    closeBtnCategory?.addEventListener('click', () => {
        rowDetailsCategory.classList.add('d-none');
        document.getElementById('rowCategoryMeals').classList.remove('d-none');
    });
}
//===================== Display Areas =====================//
export function displayAreasData(areas) {
    if (!areas || areas.length === 0) {
        rowAreaInputs.innerHTML = `<h2 class="text-white text-center">No Results Found</h2>`;
        return;
    }
    let cartona = '';
    areas.forEach(area => {
        cartona += `
        <div class="col-md-3">
            <div class="rounded-2 text-center cursor-pointer area-card">
                <i class="fa-solid fa-house-laptop fa-4x text-white"></i>
                <h3 class="text-white mt-3">${area.strArea}</h3>
            </div>
        </div>`;
    });
    rowAreaInputs.innerHTML = cartona;
}
// ===================== Display Meals By Area =====================
export function showAreaMeals() {
    const row = document.getElementById('rowAreaMeals');
    if (!allData || allData.length === 0) {
        row.innerHTML = `<h2 class="text-white text-center">No Results Found</h2>`;
        return;
    }
    let cartona = '';
    allData.forEach(meal => {
        cartona += `
        <div class="col-6 col-md-3 mb-4">
            <div class="group position-relative overflow-hidden meal-card" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" class="w-100 rounded-4" alt="${meal.strMeal}">
                <div class="layer bg-white w-100 h-100 ps-2 d-flex justify-content-center align-items-center fa-2x fw-bold rounded-4">
                    ${meal.strMeal}
                </div>
            </div>
        </div>`;
    });
    row.innerHTML = cartona;
}
//===================== Display Area Meal Details =====================//
export function displayAreaDataId() {
    const rowDetailsArea = document.getElementById('rowAreaDataIdMeals');
    if (!rowDetailsArea || !allData || allData.length === 0) {
        rowDetailsArea.innerHTML = "<h2 class='text-white'>No Data Found</h2>";
        return;
    }
    const meal = allData[0];
    let cartona = `
        <div class="col-md-4">
            <img src="${meal.strMealThumb}" class="w-100 rounded-4" alt="">
            <h2 class="text-white">${meal.strMeal}</h2>
        </div>
        <div class="col-md-8">
            <div class='text-white'>
                <div class='d-flex justify-content-between align-items-center'>
                    <h2>Instructions</h2>
                    <i class='close fa-solid fa-x fa-2x mb-5 ms-5'></i>
                </div>
                <p class='text-start'>${meal.strInstructions}</p>
                <div class='d-flex justify-content-start align-items-start flex-column'>
                <h3 class='text-start'><span class="fw-bolder">Area : </span>${meal.strArea}</h3>
                <h3><span class="fw-bolder">Category : </span>${meal.strCategory}</h3>
                <h3>Recipes :</h3></div>
                <ul class="list-unstyled d-flex g-3 flex-wrap">`;
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            cartona += `<li class="alert alert-info m-2 p-1">${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`;
        }
    }
    cartona += `</ul>
        <h3 class='text-start'>Tags :</h3>
        <div class="mt-4 d-flex justify-content-start align-items-center">
            <a href="${meal.strSource}" class="btn btn-success">Source</a>
            <a href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
        </div>
    </div></div>`;
    rowDetailsArea.innerHTML = cartona;
    const closeBtnArea = rowDetailsArea.querySelector('.close');
    closeBtnArea?.addEventListener('click', () => {
        rowDetailsArea.classList.add('d-none');
        document.getElementById('rowAreaMeals').classList.remove('d-none');
        document.getElementById('rowAreaDataIdMeals').classList.add('d-none');
    });
}
//===================== Display Ingredients =====================//
export function displayIngredientsData(ingredients) {
    if (!ingredients || ingredients.length === 0) {
        rowIngredientsInputs.innerHTML = `<h2 class="text-white text-center">No Results Found</h2>`;
        return;
    }

    let cartona = '';
    ingredients.forEach(ingredient => {
        cartona += `
        <div class="col-md-3">
          <div class="ingredient-card rounded-2 text-center cursor-pointer">
           <i class="fa-solid fa-drumstick-bite fa-4x"></i>
           <h3>${ingredient.strIngredient}</h3>
           <p>${ingredient.strDescription || ''}</p>
          </div>
        </div>`;
    });

    rowIngredientsInputs.innerHTML = cartona;
}
//===================== Display Ingredients Meals =====================//
export function showIngredientsMeals() {
    const row = document.getElementById('rowIngredientsMeals');

    if (!allData || allData.length === 0) {
        row.innerHTML = `<h2 class="text-white text-center">No Results Found</h2>`;
        return;
    }

    let cartona = '';

    allData.forEach(meal => {
        cartona += `
        <div class="col-6 col-md-3 mb-4">
            <div class="group position-relative overflow-hidden meal-card" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" class="w-100 rounded-4" alt="${meal.strMeal}">
                <div class="layer bg-white w-100 h-100 ps-2 d-flex justify-content-start text-start align-items-center fa-2x fw-bold rounded-4">
                    ${meal.strMeal}
                </div>
            </div>
        </div>`;
    });

    row.innerHTML = cartona;
}
//===================== Display Ingredients Meal Details =====================//
export function displayIngredientsDataId() {
    const row = document.getElementById('rowIngredientsDataIdMeals');

    if (!row || !allData || allData.length === 0) return;

    const meal = allData[0];

    let cartona = `
        <div class="col-md-4">
            <img src="${meal.strMealThumb}" class="w-100 rounded-4" alt="">
            <h2 class="text-white">${meal.strMeal}</h2>
        </div>

        <div class="col-md-8">
            <div class='text-white'>
                <div class='d-flex justify-content-between align-items-center'>
                    <h2>Instructions</h2>
                    <i class='close fa-solid fa-x fa-2x mb-5 ms-5'></i>
                </div>

                <p class='text-start'>${meal.strInstructions}</p>

                <div class='d-flex justify-content-start align-items-start flex-column'>
                    <h3><span class="fw-bolder">Area :</span> ${meal.strArea}</h3>
                    <h3><span class="fw-bolder">Category :</span> ${meal.strCategory}</h3>
                    <h3>Recipes :</h3>
                </div>

                <ul class="list-unstyled d-flex g-3 flex-wrap">`;

    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            cartona += `
            <li class="alert alert-info m-2 p-1">
                ${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}
            </li>`;
        }
    }

    cartona += `
                </ul>

                <h3 class='text-start'>Tags :</h3>

                <div class="mt-4 d-flex justify-content-start align-items-center">
                    <a href="${meal.strSource}" class="btn btn-success">Source</a>
                    <a href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
                </div>
            </div>
        </div>
    `;

    row.innerHTML = cartona;
}
