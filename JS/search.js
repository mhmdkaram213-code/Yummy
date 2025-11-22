const searchSection = document.querySelector('.search-section');
export const homeSection = document.querySelector('.home-section');
export const contactSection  = document.querySelector('.contact-section');
export const areaSection = document.querySelector('.area-section');
export const searchNameInput = document.getElementById('searchNameInput');
export const searchLetterNameInput = document.getElementById('searchLetterInput');
export const categorySection = document.querySelector('.category-section');
const ingredientsSection = document.querySelector('.ingredients-section');
//===================== Show Search Section =====================//
export function getSearch() {
    searchSection.classList.replace('d-none', 'd-block');
    homeSection.classList.replace('d-block', 'd-none');
    contactSection.classList.replace('d-block', 'd-none');
    categorySection.classList.replace('d-block', 'd-none');
    areaSection.classList.replace('d-block', 'd-none');
    ingredientsSection.classList.replace('d-block', 'd-none');
}

//===================== Get Search Values =====================//
export function getSearchByName() {
    return searchNameInput.value.trim();
}

export function getSearchByLetterName() {
    return searchLetterNameInput.value.trim();
}

