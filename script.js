// Password character pool classes
let uppercase = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
let lowercase = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
let numbers = ['0','1','2','3','4','5','6','7','8','9'];
let symbols = ['!', '@','#','$','%','^','&','*','(',')','-','=','+'];
// DOM elements
let passwordField = document.getElementById('password');
let uppercaseBox = document.getElementById('uppercase');
let lowercaseBox = document.getElementById('lowercase');
let numbersBox = document.getElementById('numbers');
let symbolsBox = document.getElementById('symbols');
let lengthField = document.getElementById('length');
let strengthField = document.getElementById('strength');
// Pool boolean variables
let isUppercaseChecked = uppercaseBox.checked; 
let isLowercaseChecked = lowercaseBox.checked; 
let isNumbersChecked = numbersBox.checked; 
let isSymbolsChecked = symbolsBox.checked; 
// Password pool builder function
function passwordPool() {
    let pool = [];
    if (isUppercaseChecked) {
        pool = pool.concat(uppercase);
    }
    if (isLowercaseChecked) {
        pool = pool.concat(lowercase);
    }
    if (isNumbersChecked) {
        pool = pool.concat(numbers);
    }
    if (isSymbolsChecked) {
        pool = pool.concat(symbols);
    }
    return pool;
}