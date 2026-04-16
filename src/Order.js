let currentState = welcoming;

export function handleInput(sInput) {
  return currentState(sInput);
}

export function clearInput() {
  currentState = welcoming;
}

function welcoming() {
  let aReturn = [];
  currentState = askService;
  aReturn.push("Welcome to Good Cuts!");
  aReturn.push("Would you like a Buzz Cut or Regular Cut?");
  return aReturn;
}

function askService(sInput) {
  let aReturn = [];
  currentState = welcoming;
  if (sInput.toLowerCase().includes('buzz')) {
    currentState = askWash;
    aReturn.push("Buzz Cut it is!");
    aReturn.push("Would you like to add a wash? (Yes / No)");
  } else if (sInput.toLowerCase().includes('regular')) {
    currentState = askWash;
    aReturn.push("Regular Cut it is!");
    aReturn.push("Would you like to add a wash? (Yes / No)");
  } else {
    currentState = askService;
    aReturn.push("Please choose Buzz Cut or Regular Cut.");
  }
  return aReturn;
}

function askWash(sInput) {
  let aReturn = [];
  currentState = askShampoo;
  if (sInput.toLowerCase().startsWith('y')) {
    aReturn.push("Great, we'll add a wash!");
  } else {
    aReturn.push("No wash, got it!");
  }
  aReturn.push("Would you like to purchase a bottle of shampoo to take home? (Yes / No)");
  return aReturn;
}

function askShampoo(sInput) {
  let aReturn = [];
  currentState = welcoming;
  if (sInput.toLowerCase().startsWith('y')) {
    aReturn.push("Great choice!");
    aReturn.push("We'll have a bottle ready for you at checkout.");
  } else {
    aReturn.push("No problem!");
  }
  aReturn.push("See you at Good Cuts in 120 minutes!");
  return aReturn;
}