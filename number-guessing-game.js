let number = document.getElementsByClassName("myInput")[0];
let guessMassage = document.getElementsByClassName("myH2")[0];
let guessBtn = document.getElementsByClassName("mySubmit")[0];
let message = document.getElementsByClassName("myP")[0];
let minNum = 10 ;
let maxNum = 100 ;
let running = true;
let playagainBtn = document.getElementsByClassName("playagainBtn")[0];
let randomNum = Math.floor(Math.random()*(maxNum-minNum+1)+minNum);

let attemptsText =document.getElementsByClassName("attempts")[0]; 
let attempts = 0;

guessMassage.textContent= `guess a number between ${minNum} and ${maxNum}`;
guessBtn.onclick= function(){
    while(running){
       
        let userGuess = Number(number.value);
        if (isNaN(userGuess)){
            message.textContent = `⚠️ Please enter a valid number between ${minNum} and ${maxNum}`;
            return ;
        }
        else if(userGuess > maxNum || userGuess < minNum){
        
            message.textContent= `⚠️ Please enter a valid number between ${minNum} and ${maxNum}`;

        }
        attempts++;
        attemptsText.textContent = `Attempts: ${attempts}`;

        if(userGuess > randomNum){
            message.textContent= `Lower`;
            return ; 
        }
        else if(userGuess < randomNum){
            message.textContent= `Higher`;
            return ;
        }
        else if (userGuess == randomNum){
            message.textContent= `correct !`;
        }
        attemptsText.textContent = `Attempts: ${attempts}`;
        running = false;
        
        return ;
        
    }
}

