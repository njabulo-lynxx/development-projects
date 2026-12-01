/* 
// Generating Tony's Secret Price 
let price = Math.floor(Math.random() * 100) + 1;
*/

// Guessing System
const secretPrice = 65;

function checkGuess(guess) {
    if (guess < secretPrice) {
        return "Too low";
    } else if (guess > secretPrice) {
        return "Too high";
    }

    return "Correct!";
}

console.log(checkGuess(20));
console.log(checkGuess(90));
console.log(checkGuess(65));
console.log(checkGuess(1));
