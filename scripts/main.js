const hideDisplayStyle = "none";
const startGameBTN = document.getElementById("startGameBTN");
const originalStartGameBTNDisplayStyle = startGameBTN.style.display;
startGameBTN.addEventListener("click", onStartGameBTNPressed);
const userInput = document.getElementById("userInput");
userInput.addEventListener("keydown", (event) => {
  if(event.key == "Enter") {
    // Prevent reloading the page and perform the needed function(s)
    event.preventDefault();
    onUserEnteredNation();
  }
});
const originalUserInputDisplayStyle = userInput.style.display;
userInput.style.display = hideDisplayStyle;
const countriesContainer = document.getElementById("countriesContainer");
const originalCountriesDisplayStyle = countriesContainer.style.display;
countriesContainer.style.display = hideDisplayStyle;

let countries = [];
let entries   = []; // The countries the user already inputted

window.onload = onSetup;

function onSetup()
{
  readNationsList();
  console.log("main :: On setup ran!");
}

function onStartGameBTNPressed()
{
  // Hide the start button and display the relevant components
  startGameBTN.style.display = hideDisplayStyle;
  userInput.style.display = originalUserInputDisplayStyle;
  countriesContainer.style.display = originalCountriesDisplayStyle;

  // TODO: Start the timer
}

function onUserEnteredNation()
{
  let inputValue = userInput.value;
  userInput.value = "";
  console.log("main :: User entered something.")
}

function readNationsList()
{
  // Get the file
  let filePath = "https://raw.githubusercontent.com/mledoze/countries/refs/heads/master/countries.json";
  fetch(filePath)
  .then(response => {
    return response.json();
  })
  .then(data => {
    console.log(data);
  })
}