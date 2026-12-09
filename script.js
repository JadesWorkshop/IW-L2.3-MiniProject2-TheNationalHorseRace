console.log("Script Running");

const changePosition = (horse, position) => (position <= 5 ? horse.style.setProperty('grid-column', position) : null);

let blue_position = 1;
let pink_position = 1;
let brown_position = 1;


// Query Selectors Here
const blueButton = document.querySelector("#blue-button");
const blueHorse = document.querySelector("#blue-horse");
const pinkButton = document.querySelector("#pink-button");
const pinkHorse = document.querySelector("#pink-horse");
const brownButton = document.querySelector("#brown-button");
const brownHorse = document.querySelector("#brown-horse");
const winner = document.querySelector("#winner");
const restartButton = document.querySelector("#restart-button");

// OnClick Functions Here
const advanceBlue = (e) => {
  blue_position += 1;
  changePosition(blueHorse, blue_position);
  checkWinner(blue_position, "Blue");
};
const advancePink = (e) => {
 pink_position += 1;
  changePosition(pinkHorse, pink_position);
  checkWinner(pink_position, "Pink");
};
const advanceBrown = (e) => {
 brown_position += 1;
  changePosition(brownHorse, brown_position);
  checkWinner(brown_position, "Brown");
};


// Check for a winner
const checkWinner = (position, color) => {
  if (position >= 6) {
 
    blueButton.disabled = true;
    pinkButton.disabled = true;
    brownButton.disabled = true;

    winner.textContent = `${color} Horse Wins!`;
    return true;    
   
  }
  return false;
};

const restartRace = (e) => {
  blue_position = 1;
  pink_position = 1;
  brown_position = 1;
  changePosition(blueHorse, blue_position);
  changePosition(pinkHorse, pink_position);
  changePosition(brownHorse, brown_position);
  blueButton.disabled = false;
  pinkButton.disabled = false;
  brownButton.disabled = false;


// Event Listeners Here
blueButton.addEventListener("click", advanceBlue);
pinkButton.addEventListener("click", advancePink);
brownButton.addEventListener("click", advanceBrown);
restartButton.addEventListener("click", restartRace);