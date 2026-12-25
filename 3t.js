const GameBoard = (function() {
    const board = [
        "", "", "",
        "", "", "",
        "", "", "",
    ];

    return {
        getBoard() {
            return board.slice();
        },
        placeMarker(index, symbol) {
            if (board[index] === "")
                return board[index] = symbol;
            else
                return;
        },
        resetBoard() {
            for (let i = 0; i < board.length; i++) {
               board[i] = "";
            }
        }
    };
})();

function createPlayer(name, symbol) {
    return {
        name,
        symbol
    };
}

const GameController = (function() {

       let player1;
       let player2;
       let activePlayer;
       let gameOver = false;

       return {

           startGame(name1, name2) {
             player1 = createPlayer(name1, "X");
             player2 = createPlayer(name2, "O");
             activePlayer = player1;
             gameOver = false;
             GameBoard.resetBoard();
           },

           getActivePlayer() {
            return activePlayer;
           },

           switchPlayer() {
            if (activePlayer === player1) {
               activePlayer = player2
            } else {
               activePlayer = player1
            }
           },

           playRound(index) {

            if (gameOver === true || !activePlayer) {
                return
            }
            const result = GameBoard.placeMarker(index, activePlayer.symbol);
            if (result === undefined) { 
                return
            } 
            const winner = this.checkWinner();
            if (winner !== null) {
                gameOver = true;
                return
            }

            const tie = this.checkTie();
            if (tie === true) {
                gameOver = true;
                return
            }
            this.switchPlayer();
           },

           checkWinner() {
            const board = GameBoard.getBoard();
            const winningCombinations = [
                [0, 1, 2], // pierwszy wiersz
                [3, 4, 5], // drugi wiersz
                [6, 7, 8], // trzeci wiersz
                [0, 3, 6], // pierwsza kolumna
                [1, 4, 7], // druga kolumna
                [2, 5, 8], // trzecia kolumna
                [0, 4, 8], // przekątna
                [2, 4, 6]  // druga przekątna
            ];
            for (const winningCombination of winningCombinations) {
                const firstCell = board[winningCombination[0]];
                const secondCell = board[winningCombination[1]];
                const thirdCell = board[winningCombination[2]];
                
                if (firstCell === secondCell && secondCell === thirdCell && firstCell !== "") {
                    return firstCell;
                }
            };
            return null;
           },

           checkTie() {
            const board = GameBoard.getBoard();
            const result = board.every(cell => cell !== "");
            
            return result;
           },

           getWinner() {
            const winSymbol = this.checkWinner();
             if (winSymbol === player1.symbol) {
                return player1;
             } else if (winSymbol === player2.symbol) {
                return player2;
             } else {
                return null
             }
           }
       };
})();

const addPlayers = document.querySelector(".addPlayers");
const playersCreator = document.querySelector("#playersCreator");
const confirmPlayers = document.querySelector(".confirmPlayers");

const player1Input = document.querySelector("#player1");
const player2Input = document.querySelector("#player2");

addPlayers.addEventListener("click", () => {
   playersCreator.showModal();
});

const currentPlayer = document.querySelector(".currentPlayer");
const endResult = document.querySelector(".congrats")

confirmPlayers.addEventListener("click", (event) => {
    event.preventDefault();

    if (!document.querySelector("form").checkValidity()) {
        return;
    };

    const player1 = player1Input.value;
    const player2 = player2Input.value;

    GameController.startGame(player1, player2);
    cells.forEach((cell) => {
      cell.textContent = '';
      cell.classList.remove("x", "o");
    });
    currentPlayer.textContent = `Current Turn: ${GameController.getActivePlayer().name} (${GameController.getActivePlayer().symbol})`;
    endResult.textContent = 'Have a nice game!'
    playersCreator.close();
});

const cells = document.querySelectorAll(".cell");
cells.forEach((cell, index) => {
    cell.addEventListener("click", () => {

        GameController.playRound(index);
        currentPlayer.classList.remove("x", "o");

        const activePlayer = GameController.getActivePlayer();
        if (!GameController.checkTie() && !GameController.checkWinner()) {
            currentPlayer.textContent = `Current Turn: ${activePlayer.name} (${activePlayer.symbol})`
            if (activePlayer.symbol === "X") {
                currentPlayer.classList.add("x")
            } else if (activePlayer.symbol === "O") {
              currentPlayer.classList.add("o")};
        } else if (GameController.getWinner()) {
            currentPlayer.textContent = `Current Turn: GAME OVER!`
            endResult.textContent = `Congratulations! ${activePlayer.name} (${activePlayer.symbol}) won a game!`;
                if (activePlayer.symbol === "X") {
                    endResult.classList.add("x")
            } else if (activePlayer.symbol === "O") {
                endResult.classList.add("o")};
        } else {
            currentPlayer.textContent = `Current Turn: GAME OVER!`
            endResult.textContent = `The game ended with a DRAW`;
        }
        
        const board = GameBoard.getBoard();
        cell.textContent = board[index];

        if (board[index] === "X") {
            cell.classList.add("x")
        } else if (board[index] === "O") {
            cell.classList.add("o");
        };
    })
});


