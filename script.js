
let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#comp-score");



const genCompChoice = () => {

    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
    //rock,paper,scissors
}

const drawGame = () => {
    msg.innerText = "Game was Draw. Play again!";
    msg.style.backgroundcolor = "#081b31";


}

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundcolor = "#00FF00";

    } else {
        compScore++;
        compScorepara.innerText = compScore;
        msg.innerText = `You loss! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundcolor = "#FF0000";

    }
}


const playGame = (userChoice) => {
    const compChoice = genCompChoice();
    if (userChoice === compChoice) {
        //Draw Game
        drawGame();
    } else {

        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {

            userWin = compChoice === "scissors" ? false : true;
        } else {

            compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);

    }

    //Generete computer choice -> modular
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);


    });
});