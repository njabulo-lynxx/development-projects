/*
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

*/

// Turn-allocation Logic

const lynxx = {
    "name": "Lynxx",
    "guessesRemaining": 3,
    "guessHistory": []
};

const terrah = {
    "name": "Terrah",
    "guessesRemaining": 3,
    "guessHistory": []
};

let gameState = "playing";
let finalGuessUsed = false;
let currentPlayer = lynxx;

function allocateTurn() {
    if (finalGuessUsed === true && currentPlayer["guessesRemaining"] === 0) {
        gameState = "gameOver";
    }

    if (gameState === "playing") {
        if (currentPlayer["guessesRemaining"] === 0 && currentPlayer["name"] === "Lynxx") {
            currentPlayer = terrah;
        } else if (currentPlayer["guessesRemaining"] === 0 && currentPlayer["name"] === "Terrah") {
            console.log("Let Tony cook!");
            gameState = "finalGuess";
        }
    }

    if (gameState === "finalGuess") {
        currentPlayer = terrah;
        currentPlayer["guessesRemaining"] += 1;
        finalGuessUsed = true;
        gameState = "playing";
    }
}

// Call the function
allocateTurn();
console.log(currentPlayer["name"]);
console.log(currentPlayer["guessesRemaining"]);
console.log(gameState);