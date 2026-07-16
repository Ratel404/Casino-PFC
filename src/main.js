import './style.css'
import './utils/winner'
//import './utils/update'

import winner from './utils/winner';

const pierre="pierre";
const feuille="feuille";
const ciseaux = "ciseaux";

const mains = {
    0:pierre,
    1:feuille,
    2:ciseaux
}

let soldeTotal=2000;
let montantMise=200;
let score=0;
let series=0;
let niveau = "";


const emoji = (param)=>{
        if (param==0){
            return '👊';
        }else if (param==1){
            return '✋';
        }else if (param==2){
            return '✌';
        }
}

function partie(chx){

    

    let choix_bot= Math.floor(Math.random()*3);
    let gagnant = winner(chx,choix_bot);
    let emoji_joueur = emoji(chx);
    let emoji_bot = emoji(choix_bot);
    let vct = "Tu as Gagné(e) , Félicitation !";
    let dft = "Tu as Perdu(e) , Désolé !"
    let nll = "Match Nul "
    
    const section1 = document.getElementById('section1');
    const section2 = document.getElementById('section2');
    const sect_solde = document.getElementById('montanT');
    const sect_score = document.getElementById('score');
    const sect_niveau = document.getElementById('niveau');
    const sect_series = document.getElementById('serie');
    



    if(gagnant==chx){
        soldeTotal = updateSoldeV(soldeTotal);
        score = updateScoreV(score);
        

        section2.innerHTML=`
        <h3 class=" text_result victoire">${vct}</h3>
            <div class="Leschoix">
              <p class="joueur_choix">${emoji_joueur}</p>
              <p class="bot_choix">${emoji_bot}</p>
            </div>
            <button class="btn continuer" id="continuer btn">Continuer</button>   `

        sect_solde.innerHTML=`${soldeTotal}F`;
        sect_score.innerHTML=`${score}`;
        
        
    }

    if(gagnant==choix_bot){
        soldeTotal = updateSoldeD(soldeTotal);
        score = updateScoreD(score);
       

        section2.innerHTML=`
        <h3 class=" text_result defaite">${dft}</h3>
            <div class="Leschoix">
              <p class="joueur_choix">${emoji_joueur}</p>
              <p class="bot_choix">${emoji_bot}</p>
            </div>
            <button class="btn continuer">Continuer</button>   `
        sect_solde.innerHTML=`${soldeTotal}F`;
        sect_score.innerHTML=`${score}`;
      
    }

    if(gagnant==11){
        soldeTotal = updateSoldeN(soldeTotal);
        score = updateScoreN(score);
       

        section2.innerHTML=`
        <h3 class=" text_result null">${nll}</h3>
            <div class="Leschoix">
              <p class="joueur_choix">${emoji_joueur}</p>
              <p class="bot_choix">${emoji_bot}</p>
            </div>
            <button class="btn continuer">Continuer</button>   `

        sect_solde.innerHTML=`${soldeTotal}F`;
        sect_score.innerHTML=`${score}`;
       
    }

    niveau = updateNiveau(score,niveau);
    sect_niveau.innerHTML=`${niveau}`;

    section1.classList.add('hidden');
    section1.classList.remove('active');
    section2.classList.add('active');
    section2.classList.remove('hidden');

   const boutonContinuer = section2.querySelector('.btn.continuer');
    boutonContinuer.addEventListener('click', function() {
        section2.classList.add('hidden');
        section2.classList.remove('active');
        section1.classList.add('active');
        section1.classList.remove('hidden');
    });
    console.log(boutonContinuer)

}


let btns = document.querySelectorAll('.btn-choix');
btns.forEach(btn => {
    btn.addEventListener('click', function(event) {
        let elementClique = event.currentTarget; 
        let chx = 404;
        if(soldeTotal<=0){
            alert("Vous avez tout perdu . Bye");
            return;
        }

        
        if (elementClique.classList.contains('choix0')) {
            chx = 0;
        } else if (elementClique.classList.contains('choix1')) {
            chx = 1;
        } else if (elementClique.classList.contains('choix2')) {
            chx = 2;
        }

        if (chx !== 404) {
            partie(chx);
        }
    });
});



function updateSoldeV(solde){
    let newSolde = solde + montantMise ;
    return newSolde;
}

function updateSoldeD(solde){
    let newSolde = solde-montantMise;
    return newSolde;
}

function updateSoldeN(solde){
    let newSolde = solde + montantMise ;
    return newSolde;
}

function updateScoreV(score){
    let newScore = score + 1 ;
    return newScore;
}

function updateScoreD(score){
    if(score>=0 && score<=1){
       return 0;
    } 
    
   let newScore = score - 1 ;
    if (newScore < 0) {
        return 0;
    }
   return newScore; 
}

function updateScoreN(score){
    let newScore = score + 0.5 ;
    return newScore;
}

function updateNiveau(score, niveau) {
  
  if (score >= 200) {
     let newNiveau = "Elevé";
     return newNiveau;
  } 
  if (score >= 20) {
    let newNiveau = "Moyen";
    return newNiveau;
  } 
  if(score >= 5) {
    let newNiveau = "Bas";
    return newNiveau;
  }

  let newNiveau = "Très Bas";
  return newNiveau;

}

const bTn= document.getElementById('Mise_btn');
const misee = document.getElementById('misee');
bTn.addEventListener('click', function() {
    let mt = prompt('Renseignez le montant à parier :');
    mt = Number(mt);
    if (isNaN(mt) || mt <= 0 || mt > soldeTotal) {
        alert('Misez un montant valide');
    } else {
        montantMise = mt;
        misee.innerHTML = `${montantMise}F`; 
    }
});








