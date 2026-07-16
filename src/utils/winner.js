function winner(a,b){
   let tab=[0,1,2];
   let nUll=11;
   let eRror=404;
   
   if(!(a in tab) || !(b in tab)){
    return eRror;
   }


   if (a==0){
    if (b==0){
        return nUll;
    }else if(b==1){
        return b;
    }else if(b==2){
        return a;
    }
   }

   if (a==1){
    if (b==1){
        return nUll;
    }else if(b==0){
        return a;
    }else if(b==2){
        return b;
    }
   }

   if (a==2){
    if (b==2){
        return nUll;
    }else if(b==0){
        return b;
    }else if(b==1){
        return a;
    }
   } 

}

export default winner;