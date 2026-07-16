function choix(){
    let choix;
    let btns = document.querySelectorAll('.btn-choix');
    btns.forEach(btn=>{
        btn.addEventListener('click' , function(event){
            let ElementClique = event.target;
            if (ElementClique.classList.contains('choix0')){
                choix=0;
            }else if (ElementClique.classList.contains('choix1')){
                choix=1;
            }else if (ElementClique.classList.contains('choix2')){
                choix=2;
            }else{
                choix=404;
            }
        });
    });

    return choix;
}

export default choix;