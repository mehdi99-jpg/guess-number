'use strict';

// const msg = document.querySelector('.message').textContent = 'hello world';
// console.log(msg);

// const num = document.querySelector('.number').textContent = 'X';
// console.log(num);

// const score = document.querySelector('.score').textContent = 25;
// console.log(score);

// const guess= document.querySelector('.guess').value = 17;
// console.log(guess);
let score = 20;

const secretNumber = Math.trunc(Math.random() * 20)+1;

document.querySelector('.number').textContent = secretNumber;
document.querySelector('.again').addEventListener("click",function(){
    location.reload();
});
const check  =  document.querySelector('.check').addEventListener('click',eventHandler);

function eventHandler(){
    const guess = Number(document.querySelector('.guess').value) ;
    console.log(guess,typeof guess);
    if(!guess){
        document.querySelector('.message').textContent = 'No Number!⛔';
    }else if (guess === secretNumber){
        document.querySelector('.message').textContent = 'You Have Guessed The Number Right 🎉!';
        
        document.querySelector('.message').textContent = 'Your guess is too high ↗';
        score--;
        document.querySelector('.score').textContent = score;
    }else if(guess > 20 || guess < 0){
        document.querySelector('.message').textContent = 'Your guess Must be Between 1-20 🚫';
    }else if (guess < secretNumber){
         document.querySelector('.message').textContent = 'Your guess s too low ↘'; 
         score--;
       document.querySelector('.score').textContent = score;
    }

     if(score <= 0){
            document.querySelector('.message').textContent = 'Game Over! Click Again to restart ☹';
            document.querySelector('.score').textContent = '0';
        }

    
}

