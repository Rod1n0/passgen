// Password character pool classes
const uppercase = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
const lowercase = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
const numbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const symbols = ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '-', '=', '+'];

// DOM elements
const passwordField = document.getElementById('password');
const uppercaseBox = document.getElementById('uppercase');
const lowercaseBox = document.getElementById('lowercase');
const numbersBox = document.getElementById('numbers');
const symbolsBox = document.getElementById('symbols');
const lengthField = document.getElementById('length');
const strengthField = document.getElementById('strength');
const generateBtn = document.getElementById('generate');
const copyBtn = document.getElementById('copy');

// Password pool builder function
function buildPasswordPool(hasUpper, hasLower, hasNumbers, hasSymbols) {
    let pool = [];
    if (hasUpper) {
        pool = pool.concat(uppercase);
    }
    if (hasLower) {
        pool = pool.concat(lowercase);
    }
    if (hasNumbers) {
        pool = pool.concat(numbers);
    }
    if (hasSymbols) {
        pool = pool.concat(symbols);
    }
    return pool;
}

// Password generator function
function generatePassword(length, pool) {
    let result = '';
    for (let i = 0; i < length; i++) {
        const randomBuffer = new Uint32Array(1);
        crypto.getRandomValues(randomBuffer);
        const randomIndex = randomBuffer[0] % pool.length;
        result += pool[randomIndex];
    }
    return result;
}
// console.log((generatePassword(8, buildPasswordPool(true, true, true, true))));
function evaluateStrength(length, hasUpper, hasLower, hasNumbers, hasSymbols) {
    let typesUsed = 0;
    if (hasUpper) typesUsed++;
    if (hasLower) typesUsed++;
    if (hasNumbers) typesUsed++;
    if (hasSymbols) typesUsed++;
    if (length >=12 && typesUsed >= 3) {
        return 'Strong';
    } else if (length >=8 && typesUsed >= 2) {
        return 'Medium';
    } else {
        return 'Weak';
    }
}
// console.log(evaluateStrength(12, true, true, true, true)); // Strong
generateBtn.onclick = function() {
    let hasUpper = uppercaseBox.checked;
    let hasLower = lowercaseBox.checked;
    let hasNumbers = numbersBox.checked;
    let hasSymbols = symbolsBox.checked;
    let length = Number(lengthField.value);

    if (Number.isNaN(length) || length < 6 || length > 32) {
        passwordField.value = '';
        strengthField.textContent = 'Length must be between 6 and 32.';
        strengthField.className = '';
        return;
    }

    let pool = buildPasswordPool(hasUpper, hasLower, hasNumbers, hasSymbols);

    if (pool.length === 0) {
        passwordField.value = '';
        strengthField.textContent = 'Select at least one character type.';
        strengthField.className = '';
        return;
    }

    passwordField.value = generatePassword(length, pool);
    let strength = evaluateStrength(length, hasUpper, hasLower, hasNumbers, hasSymbols);
    strengthField.textContent = strength;
    strengthField.className = strength.toLowerCase();
}
copyBtn.onclick = function() {
    if (passwordField.value === '') {
        strengthField.textContent = 'Nothing to copy.';
        strengthField.className = 'weak';
        return;
    }
    navigator.clipboard.writeText(passwordField.value);
    copyBtn.textContent = 'Copied!';
    setTimeout(() => {
        copyBtn.textContent = 'Copy';
    }, 1500);
}
lengthField.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') generateBtn.click();
});

generateBtn.click();
const cursor = document.querySelector('.cursor');

window.addEventListener('mousemove', (e) => {
    cursor.style.opacity = '1';
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
});

document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
});

document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, input, label')) {
        cursor.classList.add('hovered');
    }
});

document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, input, label')) {
        cursor.classList.remove('hovered');
    }
});