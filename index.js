
const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copyIconEl = document.querySelector(".fa-copy");
const alertEl = document.querySelector(".alert-container");

let alertTimeout;

btnEl.addEventListener("click", () => {
    createPassword();
});

copyIconEl.addEventListener("click", () => {
    copyPassword();
});

function createPassword() {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passwordLength = 14;

    let password = "";

    for (let index = 0; index < passwordLength; index++) {
        const randomNum = Math.floor(Math.random() * chars.length);

        password += chars[randomNum];

        console.log(randomNum, password);
    }

    inputEl.value = password;
}

async function copyPassword() {
    if (!inputEl.value) {
        return;
    }

    try {
        await navigator.clipboard.writeText(inputEl.value);

        showAlert("Senha copiada!");

    } catch (error) {
        showAlert("Não foi possível copiar!");
        console.error("Erro ao copiar senha:", error);
    }
}

function showAlert(message) {
    alertEl.textContent = message;

    alertEl.classList.add("active");

    clearTimeout(alertTimeout);

    alertTimeout = setTimeout(() => {
        alertEl.classList.remove("active");
    }, 2000);
}
