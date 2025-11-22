//===================== All Meals Data =====================//
export let allData = [];

//===================== Fetch All Meals =====================//
export async function getApi() {
    const res = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');
    const data = await res.json();
    allData = data.meals || [];
    return allData;
}

//===================== Fetch Meal By ID =====================//
export async function getApiId(id) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    const data = await res.json();
    allData = data.meals || [];
    return allData;
}

//===================== Search Meals By Name =====================//
export async function searchApiByName(name) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
    const data = await res.json();
    allData = data.meals || [];
    return allData;
}

//===================== Search Meals By First Letter =====================//
export async function searchApiByLetterName(letter) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
    const data = await res.json();
    allData = data.meals || [];
    return allData;
}

//===================== Fetch Categories =====================//
export async function getApiCategories() {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
    const data = await res.json();
    return data.categories || [];
}

//===================== Fetch Meals By Category =====================//
export async function getApiByCategory(categoryName) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`);
    const data = await res.json();
    allData = data.meals || [];
    return allData;
}
//===================== Fetch Meals By Category =====================//
export async function getApiByCategoryId(id) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    const data = await res.json();
    allData = data.meals || [];
    return allData;
}
//===================== Fetch Areas =====================//
export async function getApiAreas() {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list");
    const data = await res.json();
    return data.meals || [];
}
//===================== Fetch Meals By Areas =====================//
export async function getApiByAreas(areaName) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`);
    const data = await res.json();
    allData = data.meals || [];
    return allData;
}
//===================== Fetch Meals By Areas =====================//
export async function getApiByAreasId(id) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    const data = await res.json();
    allData = data.meals || [];
    return allData;
}
//===================== Fetch Ingredients =====================//
export async function getApiIngredients() {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list");
    const data = await res.json();
    return data.meals || [];
}
//===================== Fetch Meals By Ingredients =====================//
export async function getApiByIngredients(ingredientName) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredientName}`);
    const data = await res.json();
    allData = data.meals || [];
    return allData;
}
//===================== Fetch Meals By Ingredients =====================//
export async function getApiByIngredientsId(id) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    const data = await res.json();
    allData = data.meals || [];
    return allData;
}