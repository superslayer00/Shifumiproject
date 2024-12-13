
let playerWins = 0;
let computerWins = 0;
let roundsPlayed = 0;

function computerChoice() {
    const choices = ['Pierre', 'Papier', 'Ciseaux'];
    return choices[Math.floor(Math.random() * choices.length)];
}

function playerChoice(playerChoice) {
    const computer = computerChoice();
    const computerText = document.getElementById('computer-choice');
    const resultText = document.getElementById('game-result');
    const scoreText = document.getElementById('score');

    roundsPlayed++;
    
    computerText.textContent = `Ordinateur a choisi : ${computer}`;

    if (playerChoice === computer) {
        resultText.textContent = 'Égalité 🤝';
        resultText.style.color = 'gray';
    } else if (
        (playerChoice === 'Pierre' && computer === 'Ciseaux') ||
        (playerChoice === 'Ciseaux' && computer === 'Papier') ||
        (playerChoice === 'Papier' && computer === 'Pierre')
    ) {
        resultText.textContent = '✅ Tu as gagné !';
        resultText.style.color = 'green';
        playerWins++;
    } else {
        resultText.textContent = '😢 Tu as perdu !';
        resultText.style.color = 'red';
        computerWins++;
    }

    scoreText.textContent = `Score : Toi ${playerWins} | Ordinateur ${computerWins}`;

    if (roundsPlayed > 11) {
        setTimeout(() => {
            // alert('Tu as joué 10 parties ! Reviens pour rejouer !');
            restartGame();
        }, 3000);
    }
}

function restartGame() {
    playerWins = 0;
    computerWins = 0;
    roundsPlayed = 0;

    const computerText = document.getElementById('computer-choice');
    const resultText = document.getElementById('game-result');
    const scoreText = document.getElementById('score');

    computerText.textContent = '';
    resultText.textContent = '';
    scoreText.textContent = 'Score : Toi 0 | Ordinateur 0';

    document.getElementById('btn-restart').style.display = 'none';
}
