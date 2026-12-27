document.addEventListener("DOMContentLoaded", () => {
    const WINNING_SCORE = 5;
    const CHOICES = ["pierre", "feuille", "ciseaux"];
    const LABELS = {
        pierre: "Pierre",
        feuille: "Feuille",
        ciseaux: "Ciseaux"
    };

    const playerScoreEl = document.getElementById("player-score");
    const computerScoreEl = document.getElementById("computer-score");
    const choiceButtons = document.querySelectorAll(".choice-btn");
    const choicesDisplay = document.getElementById("choices-display");
    const roundResult = document.getElementById("round-result");
    const resultArea = document.getElementById("result-area");
    const resetBtn = document.getElementById("reset-btn");
    const historyList = document.getElementById("history-list");
    const emptyHistory = document.getElementById("empty-history");

    let playerScore = 0;
    let computerScore = 0;
    let roundCount = 0;
    let gameOver = false;

    function getComputerChoice() {
        const randomIndex = Math.floor(Math.random() * CHOICES.length);
        return CHOICES[randomIndex];
    }

    function determineWinner(player, computer) {
        if (player === computer) {
            return "draw";
        }
        if (
            (player === "pierre" && computer === "ciseaux") ||
            (player === "feuille" && computer === "pierre") ||
            (player === "ciseaux" && computer === "feuille")
        ) {
            return "win";
        }
        return "lose";
    }

    function triggerResultAnimation() {
        resultArea.classList.remove("animate-pop");
        void resultArea.offsetWidth;
        resultArea.classList.add("animate-pop");
    }

    function addHistoryEntry(round, playerChoice, computerChoice, outcome) {
        emptyHistory.classList.add("hidden");

        const li = document.createElement("li");
        li.className = "history-item";

        const detailsSpan = document.createElement("span");
        detailsSpan.textContent = `Manche ${round} : Vous (${LABELS[playerChoice]}) vs Ordinateur (${LABELS[computerChoice]})`;

        const outcomeSpan = document.createElement("span");
        if (outcome === "win") {
            outcomeSpan.className = "badge-win";
            outcomeSpan.textContent = "Gagné";
        } else if (outcome === "lose") {
            outcomeSpan.className = "badge-lose";
            outcomeSpan.textContent = "Perdu";
        } else {
            outcomeSpan.className = "badge-draw";
            outcomeSpan.textContent = "Égalité";
        }

        li.appendChild(detailsSpan);
        li.appendChild(outcomeSpan);
        historyList.prepend(li);
    }

    function setChoicesDisabled(disabled) {
        choiceButtons.forEach((btn) => {
            btn.disabled = disabled;
        });
    }

    function playRound(playerChoice) {
        if (gameOver) {
            return;
        }

        const computerChoice = getComputerChoice();
        const outcome = determineWinner(playerChoice, computerChoice);
        roundCount += 1;

        choicesDisplay.textContent = `Vous avez choisi ${LABELS[playerChoice]} — L'ordinateur a choisi ${LABELS[computerChoice]}.`;
        roundResult.className = `round-result ${outcome}`;

        if (outcome === "win") {
            playerScore += 1;
            playerScoreEl.textContent = playerScore;
            roundResult.textContent = "Gagné !";
        } else if (outcome === "lose") {
            computerScore += 1;
            computerScoreEl.textContent = computerScore;
            roundResult.textContent = "Perdu !";
        } else {
            roundResult.textContent = "Égalité !";
        }

        addHistoryEntry(roundCount, playerChoice, computerChoice, outcome);
        triggerResultAnimation();

        // Vérifier si un joueur a atteint 5 points
        if (playerScore === WINNING_SCORE || computerScore === WINNING_SCORE) {
            gameOver = true;
            setChoicesDisabled(true);
            if (playerScore === WINNING_SCORE) {
                roundResult.className = "round-result win";
                roundResult.textContent = "Félicitations ! Vous avez remporté la partie (5 points) !";
            } else {
                roundResult.className = "round-result lose";
                roundResult.textContent = "Partie terminée : l'ordinateur a atteint 5 points.";
            }
        }
    }

    function resetGame() {
        playerScore = 0;
        computerScore = 0;
        roundCount = 0;
        gameOver = false;

        playerScoreEl.textContent = "0";
        computerScoreEl.textContent = "0";
        choicesDisplay.textContent = "Faites votre choix pour commencer !";
        roundResult.textContent = "";
        roundResult.className = "round-result";
        historyList.innerHTML = "";
        emptyHistory.classList.remove("hidden");
        setChoicesDisabled(false);
    }

    choiceButtons.forEach((button) => {
        button.addEventListener("click", () => {
            playRound(button.dataset.choice);
        });
    });

    resetBtn.addEventListener("click", resetGame);
});
