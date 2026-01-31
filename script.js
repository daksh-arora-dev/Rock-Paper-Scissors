let userScorePara = document.querySelector("#userScore");
let comScorePara = document.querySelector("#comScore");
let userScore = 0;
let comScore = 0;
let commentary = document.querySelector(".msgTxt");
let header = document.querySelector(".header");
const choices = document.querySelectorAll(".choice");
const options = ["Rock", "Paper", "Scissors"]
choices.forEach((choice) => {
    choice.addEventListener("click" ,() => {
        const userChoice = choice.id;
        console.log(`User clicked ${userChoice}`);

        const comChoice = options[Math.floor((Math.random())*3)];
        console.log(`Computer clicked ${comChoice}`);
        let userWin;
        if (userChoice === comChoice){
            console.log("It was a tie.");
            commentary.innerText = "It was a Tie!!";
            commentary.style.backgroundColor = "#9CA3AF";
            header.style.backgroundColor = "#9CA3AF";
            return;
        } else {
            if (userChoice ==="Rock"){
                userWin = comChoice === "Scissors"? true : false;
            } else if (userChoice ==="Paper"){
                userWin = comChoice === "Rock"? true : false;
            } 
            else  {
                userWin = comChoice === "Paper"? true : false;
            }
        }
        if (userWin === true) {
            console.log("User Won.");
            userScore++;
            commentary.innerText = "You Won. Once more?";
            commentary.style.backgroundColor = "#1DB954";
            header.style.backgroundColor = "#1DB954";
        } else {
            console.log("Computer Won.")
            comScore++;
            commentary.innerText = "You Lost. Try again!!";
            commentary.style.backgroundColor = "#e63946";
            header.style.backgroundColor = "#e63946";
        }
        userScorePara.innerText = userScore;
        comScorePara.innerText = comScore;
    })
});