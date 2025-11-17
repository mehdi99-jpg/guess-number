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
let highscore = 0;
let secretNumber = Math.trunc(Math.random() * 20) + 1;

document.querySelector('.number').textContent = '?'; 

//reset the game by clicking again
document.querySelector('.again').addEventListener("click", function(){
    secretNumber = Math.trunc(Math.random() * 20) + 1;
    score = 20;

   document.querySelector('.number').textContent = '?'; 
   document.querySelector('.guess').value = '';
   document.querySelector('.message').textContent = 'Start guessing...';
   document.querySelector('body').style.backgroundColor = '#222';
   document.querySelector('.number').style.width = '15rem';
   document.querySelector('.score').textContent = score;

});

document.querySelector('.check').addEventListener('click', eventHandler);

function eventHandler(){
    const guess = Number(document.querySelector('.guess').value);
    console.log(guess, typeof guess);
    
    // checking the game if its already over if yes stop excecution
    if(score <= 0){
        document.querySelector('.message').textContent = 'Game Over! Click Again to restart ☹';
        return; 
    }
    
    // check if the check box empty or its a falsy value === 0
    if(!guess){
        document.querySelector('.message').textContent = 'No Number!⛔';
    }
    // check if out of range (1-20)
    else if(guess > 20 || guess < 1){
        document.querySelector('.message').textContent = 'Your guess Must be Between 1-20 🚫';
    }
    // if the guess is right
    else if (guess === secretNumber){
        document.querySelector('.message').textContent = 'You Have Guessed The Number Right 🎉!';
        document.querySelector('.number').textContent = secretNumber; 
        document.querySelector('.highscore').textContent = score; 
        document.querySelector('body').style.backgroundColor = '#60b347'; 
        document.querySelector('.number').style.width = '30rem'; 
        if(score>highscore){
            highscore=score;
            document.querySelector('.highscore').textContent = highscore;
        }
    }
    // Guess too high
    else if(guess > secretNumber){
        document.querySelector('.message').textContent = 'Your guess is too high ↗';
        score--;
        document.querySelector('.score').textContent = score;
        
        if(score <= 0){
            document.querySelector('.message').textContent = 'Game Over! Click Again to restart ☹';
        }
    }
    // Guess too low
    else if (guess < secretNumber){
        document.querySelector('.message').textContent = 'Your guess is too low ↘'; 
        score--;
        document.querySelector('.score').textContent = score;
        
        if(score <= 0){
            document.querySelector('.message').textContent = 'Game Over! Click Again to restart ☹';
        }
    }
}