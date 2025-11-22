export const submitBtn = document.getElementById('submitBtn');

//===================== Validate Each Input =====================//
export function validationInputs(element) {
    const id = element.id;
    const val = element.value;
    const regex = {
        nameInput: /^[A-Za-z ]{3,20}$/,
        emailInput: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phoneInput: /^01[0-2,5][0-9]{8}$/,
        ageInput: /^(1[0-9]|[2-9][0-9]|100)$/,
        passwordInput: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
        repasswordInput: new RegExp('^' + document.getElementById("passwordInput").value + '$')
    };

    if (regex[id].test(val)) {
        element.classList.add('is-valid');
        element.classList.remove('is-invalid');
        element.nextElementSibling?.classList.replace('d-block', 'd-none');
        return true;
    } else {
        element.classList.add('is-invalid');
        element.classList.remove('is-valid');
        element.nextElementSibling?.classList.replace('d-none', 'd-block');
        return false;
    }
}

//===================== Check All Inputs Valid =====================//
export function checkAllValid() {
    const inputs = ['nameInput','emailInput','phoneInput','ageInput','passwordInput','repasswordInput'].map(id => document.getElementById(id));
    const allValid = inputs.every(input => validationInputs(input));
    if (allValid) {
        submitBtn.removeAttribute("disabled");
        submitBtn.classList.add("btn-danger", "text-black");
    } else {
        submitBtn.setAttribute("disabled", true);
        submitBtn.classList.remove("btn-danger", "text-black");
    }
}

//===================== Clear All Inputs =====================//
export function clearInputs() {
    const allInputs = document.querySelectorAll('.contact-section input');
    allInputs.forEach(input => {
        input.value = "";
        input.classList.remove("is-valid", "is-invalid");
        input.nextElementSibling?.classList.replace("d-block", "d-none");
    });
    submitBtn.setAttribute("disabled", true);
    submitBtn.classList.remove("btn-danger", "text-black");
}
