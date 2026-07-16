function updateSoldeV(solde){
    let newSolde = solde + 200 ;
    return newSolde;
}

function updateSoldeD(solde){
    let newSolde = solde-200;
    return newSolde;
}

function updateSoldeN(solde){
    let newSolde = solde + 100 ;
    return newSolde;
}

function updateScoreV(score){
    let newScore = score + 10 ;
    return newScore;
}

function updateScoreD(score){
    if(score<10){
       let newScore = score - 10 ;
        return newScore; 
    } 
    return score;
}

function updateScoreN(score){
    let newScore = score + 5 ;
    return newScore;
}

function updateNiveau(score, niveau) {
  let newNiveau = "";
  
  if (score > 200) {
    newNiveau = "Elevé";
  } else if (score > 50) {
    newNiveau = "Moyen";
  } else {
    newNiveau = "Bas";
  }
  
  return newNiveau;
}

