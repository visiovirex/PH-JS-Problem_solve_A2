// Problem 1 — Match Winner
function matchWinner(teamAGoals, teamBGoals) {
  if(typeof teamAGoals !== "number" || typeof teamBGoals !== "number"){
    return "Invalid";
  }else if(teamAGoals > teamBGoals){
    return "Team A Won";
  }else if(teamBGoals > teamAGoals){
    return "Team B Won";
  }else{
    return "Draw";
  }
}

// Problem 2 — Elevator Weight Safety Checker
function isElevatorSafe(weights) {
  if(!Array.isArray(weights)){
    return "Invalid";
  }
  let totalWeight = 0;
  for(let i = 0; i < weights.length; i++){
    totalWeight += weights[i];
  }
  if(totalWeight <= 400){
    return true;
  }else{
    return false;
  }
};

// Problem 3 — AI Token Cost Calculator
function calculateAiCost(tokensUsed) {
 if(typeof tokensUsed !== "number" || tokensUsed < 0){
    return "Invalid";
 }else if(tokensUsed <= 500){
    return 0;
 }else{
    let extraToken = tokensUsed - 500;
    let extraBlock = Math.floor(extraToken / 100);
    let tokenCost = extraBlock * 5;
    return tokenCost;
 }
};

// Problem 4 — Top Rated Restaurant Finder


// Problem 5 —Debugging Challenge: API Response Time Monitor
