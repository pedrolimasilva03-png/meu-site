document.addEventListener('DOMContentLoaded', () => {
    const boardCells = document.querySelectorAll('.cell');
    const statusMsg = document.getElementById('statusMsg');
    const restartBtn = document.getElementById('restartBtn');
    const lossModal = document.getElementById('lossModal');
    const punishBtn = document.getElementById('punishBtn');
  
    let board = ['', '', '', '', '', '', '', '', ''];
    let gameActive = true;
    const HUMAN = 'X';
    const AI = 'O';
  
    const winningConditions = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
      [0, 4, 8], [2, 4, 6]             // Diagonais
    ];
  
    boardCells.forEach(cell => cell.addEventListener('click', handleCellClick));
    restartBtn.addEventListener('click', resetGame);
    punishBtn.addEventListener('click', redirectToRandomWiki);
  
    function handleCellClick(e) {
      const index = e.target.getAttribute('data-index');
  
      if (board[index] !== '' || !gameActive) return;
  
      makeMove(index, HUMAN);
  
      if (checkWin(board, HUMAN)) {
        statusMsg.innerText = "Você venceu! (Milagre)";
        gameActive = false;
        return;
      }
  
      if (isBoardFull(board)) {
        statusMsg.innerText = "Empate!";
        gameActive = false;
        return;
      }
  
      // Vez da IA
      gameActive = false;
      statusMsg.innerText = "IA pensando...";
      setTimeout(() => {
        const bestMove = getBestMove();
        makeMove(bestMove, AI);
  
        if (checkWin(board, AI)) {
          statusMsg.innerText = "Você perdeu!";
          triggerLossPunishment();
        } else if (isBoardFull(board)) {
          statusMsg.innerText = "Empate!";
        } else {
          statusMsg.innerText = "Sua vez (Você é o X)";
          gameActive = true;
        }
      }, 400);
    }
  
    function makeMove(index, player) {
      board[index] = player;
      const cell = boardCells[index];
      cell.innerText = player;
      cell.classList.add(player.toLowerCase());
    }
  
    function checkWin(currentBoard, player) {
      return winningConditions.some(condition => {
        return condition.every(index => currentBoard[index] === player);
      });
    }
  
    function isBoardFull(currentBoard) {
      return currentBoard.every(cell => cell !== '');
    }
  
    function triggerLossPunishment() {
      setTimeout(() => {
        lossModal.style.display = 'flex';
      }, 500);
    }
  
    function redirectToRandomWiki() {
        // Redireciona para um artigo aleatório da Wikipedia em INGLÊS
        window.location.href = "https://en.wikipedia.org/wiki/Special:Random";
      }
  
    function resetGame() {
      board = ['', '', '', '', '', '', '', '', ''];
      gameActive = true;
      statusMsg.innerText = "Sua vez (Você é o X)";
      lossModal.style.display = 'none';
      boardCells.forEach(cell => {
        cell.innerText = '';
        cell.classList.remove('x', 'o');
      });
    }
  
    // Minimax AI
    function getBestMove() {
      let bestScore = -Infinity;
      let move;
      for (let i = 0; i < 9; i++) {
        if (board[i] === '') {
          board[i] = AI;
          let score = minimax(board, 0, false);
          board[i] = '';
          if (score > bestScore) {
            bestScore = score;
            move = i;
          }
        }
      }
      return move;
    }
  
    function minimax(currentBoard, depth, isMaximizing) {
      if (checkWin(currentBoard, AI)) return 10 - depth;
      if (checkWin(currentBoard, HUMAN)) return depth - 10;
      if (isBoardFull(currentBoard)) return 0;
  
      if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
          if (currentBoard[i] === '') {
            currentBoard[i] = AI;
            let score = minimax(currentBoard, depth + 1, false);
            currentBoard[i] = '';
            bestScore = Math.max(score, bestScore);
          }
        }
        return bestScore;
      } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
          if (currentBoard[i] === '') {
            currentBoard[i] = HUMAN;
            let score = minimax(currentBoard, depth + 1, true);
            currentBoard[i] = '';
            bestScore = Math.min(score, bestScore);
          }
        }
        return bestScore;
      }
    }
  });