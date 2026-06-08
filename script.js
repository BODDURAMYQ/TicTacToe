class TicTacToe {
    constructor() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X'; // Human
        this.gameOver = false;
        this.playerScore = localStorage.getItem('playerScore') || 0;
        this.aiScore = localStorage.getItem('aiScore') || 0;
        this.drawScore = localStorage.getItem('drawScore') || 0;
        
        this.cells = document.querySelectorAll('.cell');
        this.message = document.getElementById('message');
        this.resetBtn = document.getElementById('resetBtn');
        this.resetScoreBtn = document.getElementById('resetScoreBtn');
        
        this.init();
    }
    
    init() {
        this.cells.forEach(cell => {
            cell.addEventListener('click', (e) => this.handleCellClick(e));
        });
        
        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.resetScoreBtn.addEventListener('click', () => this.resetScores());
        
        this.updateScoreDisplay();
        this.updateMessage();
    }
    
    handleCellClick(e) {
        const cell = e.target;
        const index = parseInt(cell.dataset.index);
        
        if (!this.gameOver && this.board[index] === null) {
            this.board[index] = 'X';
            this.updateCellDisplay(index, 'X');
            
            // Check if player won
            if (this.checkWin('X')) {
                this.endGame('You Win! 🎉');
                this.playerScore++;
                return;
            }
            
            // Check for draw
            if (this.isBoardFull()) {
                this.endGame('Draw! 🤝');
                this.drawScore++;
                return;
            }
            
            // AI move
            setTimeout(() => this.aiMove(), 500);
        }
    }
    
    aiMove() {
        const bestMove = this.minimax(this.board, 0, true).index;
        
        if (bestMove !== -1) {
            this.board[bestMove] = 'O';
            this.updateCellDisplay(bestMove, 'O');
            
            // Check if AI won
            if (this.checkWin('O')) {
                this.endGame('AI Wins! 🤖');
                this.aiScore++;
                return;
            }
            
            // Check for draw
            if (this.isBoardFull()) {
                this.endGame('Draw! 🤝');
                this.drawScore++;
                return;
            }
        }
        
        this.updateMessage();
    }
    
    minimax(board, depth, isMaximizing) {
        // Terminal states
        if (this.checkWinArray(board, 'O')) {
            return { score: 10 - depth, index: -1 };
        }
        if (this.checkWinArray(board, 'X')) {
            return { score: depth - 10, index: -1 };
        }
        if (this.isBoardFullArray(board)) {
            return { score: 0, index: -1 };
        }
        
        if (isMaximizing) {
            // AI's turn (O)
            let bestScore = -Infinity;
            let bestMove = -1;
            
            for (let i = 0; i < 9; i++) {
                if (board[i] === null) {
                    board[i] = 'O';
                    const score = this.minimax(board, depth + 1, false).score;
                    board[i] = null;
                    
                    if (score > bestScore) {
                        bestScore = score;
                        bestMove = i;
                    }
                }
            }
            
            return { score: bestScore, index: bestMove };
        } else {
            // Player's turn (X)
            let bestScore = Infinity;
            let bestMove = -1;
            
            for (let i = 0; i < 9; i++) {
                if (board[i] === null) {
                    board[i] = 'X';
                    const score = this.minimax(board, depth + 1, true).score;
                    board[i] = null;
                    
                    if (score < bestScore) {
                        bestScore = score;
                        bestMove = i;
                    }
                }
            }
            
            return { score: bestScore, index: bestMove };
        }
    }
    
    checkWinArray(board, player) {
        const winPatterns = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];
        
        return winPatterns.some(pattern =>
            pattern.every(index => board[index] === player)
        );
    }
    
    isBoardFullArray(board) {
        return board.every(cell => cell !== null);
    }
    
    checkWin(player) {
        const winPatterns = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];
        
        return winPatterns.some(pattern =>
            pattern.every(index => this.board[index] === player)
        );
    }
    
    isBoardFull() {
        return this.board.every(cell => cell !== null);
    }
    
    updateCellDisplay(index, player) {
        const cell = this.cells[index];
        cell.textContent = player;
        cell.classList.add(player.toLowerCase());
        cell.classList.add('disabled');
    }
    
    endGame(result) {
        this.gameOver = true;
        this.message.textContent = result;
        this.updateScoreDisplay();
    }
    
    updateMessage() {
        if (!this.gameOver) {
            this.message.textContent = 'Your turn!';
        }
    }
    
    resetGame() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X';
        this.gameOver = false;
        
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'disabled', 'winner');
        });
        
        this.updateMessage();
    }
    
    resetScores() {
        this.playerScore = 0;
        this.aiScore = 0;
        this.drawScore = 0;
        
        localStorage.setItem('playerScore', 0);
        localStorage.setItem('aiScore', 0);
        localStorage.setItem('drawScore', 0);
        
        this.updateScoreDisplay();
    }
    
    updateScoreDisplay() {
        document.getElementById('playerScore').textContent = this.playerScore;
        document.getElementById('aiScore').textContent = this.aiScore;
        document.getElementById('drawScore').textContent = this.drawScore;
        
        localStorage.setItem('playerScore', this.playerScore);
        localStorage.setItem('aiScore', this.aiScore);
        localStorage.setItem('drawScore', this.drawScore);
    }
}

// Initialize game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});
