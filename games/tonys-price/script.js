// Generating Tony's Secret Price 
const secretPrice = Math.floor(Math.random() * 100) + 1;

// Guessing System
function checkGuess(guess) {
    if (guess < secretPrice) {
        return "Too low";
    } else if (guess > secretPrice) {
        return "Too high";
    }

    return "Correct!";
}

console.log("Secret Price: " + secretPrice)
for (let i = 1; i <= 10; i++) {
    console.log(i + ". " + checkGuess(i));
}