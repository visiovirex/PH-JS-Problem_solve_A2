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


// Problem 3 — AI Token Cost Calculator


// Problem 4 — Top Rated Restaurant Finder


// Problem 5 —Debugging Challenge: API Response Time Monitor
