const userScoreEl = document.getElementById('user-score');
const cpuScoreEl = document.getElementById('cpu-score');
const choicesContainer = document.getElementById('choices-container');
const resultArea = document.getElementById('result-area');
const winnerMsg = document.getElementById('winner-msg');
const userChoiceImg = document.getElementById('user-choice-img');
const cpuChoiceImg = document.getElementById('cpu-choice-img');
const userChoiceText = document.getElementById('user-choice-text');
const cpuChoiceText = document.getElementById('cpu-choice-text');
const playAgainBtn = document.getElementById('play-again');

let userScore = 0;
let cpuScore = 0;

const choices = [
    { id: 'rock', name: 'ROCK', beats: 'scissors', img: 'assets/rock.png', color: '#3b82f6' },
    { id: 'paper', name: 'PAPER', beats: 'rock', img: 'assets/paper.png', color: '#10b981' },
    { id: 'scissors', name: 'SCISSORS', beats: 'paper', img: 'assets/scissors.png', color: '#f43f5e' }
];

function getCPUChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function updateScore(winner) {
    if (winner === 'user') {
        userScore++;
        userScoreEl.textContent = userScore;
        winnerMsg.textContent = 'YOU WIN!';
        winnerMsg.style.textShadow = '0 0 20px var(--success)';
        winnerMsg.style.color = 'var(--success)';
    } else if (winner === 'cpu') {
        cpuScore++;
        cpuScoreEl.textContent = cpuScore;
        winnerMsg.textContent = 'CPU WINS!';
        winnerMsg.style.textShadow = '0 0 20px var(--danger)';
        winnerMsg.style.color = 'var(--danger)';
    } else {
        winnerMsg.textContent = "IT'S A TIE!";
        winnerMsg.style.textShadow = 'none';
        winnerMsg.style.color = 'var(--text-white)';
    }
}

async function playRound(userChoiceId) {
    const userChoice = choices.find(c => c.id === userChoiceId);
    const cpuChoice = getCPUChoice();

    // Preparation
    choicesContainer.style.opacity = '0';
    setTimeout(() => {
        choicesContainer.style.display = 'none';
        resultArea.style.display = 'flex';

        // Show placeholder images for shaking
        userChoiceImg.src = 'assets/rock.png';
        cpuChoiceImg.src = 'assets/rock.png';
        userChoiceText.textContent = 'Ready?';
        cpuChoiceText.textContent = 'Ready?';
        winnerMsg.textContent = 'WAITING...';

        userChoiceImg.classList.add('shaking');
        cpuChoiceImg.classList.add('shaking');

        resultArea.classList.add('active');
    }, 300);

    // After 1 second of shaking, reveal result
    setTimeout(() => {
        userChoiceImg.classList.remove('shaking');
        cpuChoiceImg.classList.remove('shaking');

        userChoiceImg.src = userChoice.img;
        userChoiceText.textContent = userChoice.name;
        userChoiceImg.style.filter = `drop-shadow(0 0 15px ${userChoice.color})`;

        cpuChoiceImg.src = cpuChoice.img;
        cpuChoiceText.textContent = cpuChoice.name;
        cpuChoiceImg.style.filter = `drop-shadow(0 0 15px ${cpuChoice.color})`;

        let winner;
        if (userChoiceId === cpuChoice.id) {
            winner = 'tie';
        } else if (userChoice.beats === cpuChoice.id) {
            winner = 'user';
        } else {
            winner = 'cpu';
        }

        updateScore(winner);
    }, 1500);
}

// Event Listeners
document.querySelectorAll('.choice-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        playRound(btn.id);
    });
});

playAgainBtn.addEventListener('click', () => {
    resultArea.classList.remove('active');
    setTimeout(() => {
        resultArea.style.display = 'none';
        choicesContainer.style.display = 'flex';
        setTimeout(() => {
            choicesContainer.style.opacity = '1';
        }, 50);
    }, 500);
});
