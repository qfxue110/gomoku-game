// 五子棋游戏逻辑
import { drawBoard, drawPiece, highlightLastMove } from './render.js';
import { checkWin } from './utils.js';

class GomokuGame {
    constructor(canvasId) {
        // 获取画布元素
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');

        // 游戏配置
        this.boardSize = 15;      // 棋盘行列数
        this.cellSize = 38;       // 格子大小
        this.padding = 19;        // 边距

        // 游戏状态
        this.board = [];          // 棋盘数据
        this.currentPlayer = 1;   // 当前玩家 (1=黑棋, 2=白棋)
        this.gameOver = false;    // 游戏是否结束
        this.lastMove = null;     // 最后一步位置

        // 初始化游戏
        this.init();
    }

    // 初始化游戏
    init() {
        // 初始化棋盘数组
        this.board = Array(this.boardSize).fill(null)
            .map(() => Array(this.boardSize).fill(0));

        // 重置游戏状态
        this.currentPlayer = 1;
        this.gameOver = false;
        this.lastMove = null;

        // 绘制棋盘
        this.render();

        // 更新玩家显示
        this.updatePlayerDisplay();
    }

    // 渲染游戏画面
    render() {
        drawBoard(this.ctx, this.boardSize, this.cellSize, this.padding);

        // 绘制所有已落的棋子
        for (let row = 0; row < this.boardSize; row++) {
            for (let col = 0; col < this.boardSize; col++) {
                if (this.board[row][col] !== 0) {
                    drawPiece(this.ctx, row, col, this.board[row][col], this.cellSize, this.padding);
                }
            }
        }

        // 高亮最后一步
        if (this.lastMove) {
            highlightLastMove(this.ctx, this.lastMove.row, this.lastMove.col, this.cellSize, this.padding);
        }
    }

    // 处理点击事件
    handleClick(event) {
        if (this.gameOver) return;

        // 获取点击位置
        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        // 计算最近的交叉点
        const col = Math.round((x - this.padding) / this.cellSize);
        const row = Math.round((y - this.padding) / this.cellSize);

        // 检查位置是否有效
        if (row < 0 || row >= this.boardSize || col < 0 || col >= this.boardSize) {
            return;
        }

        // 检查位置是否已有棋子
        if (this.board[row][col] !== 0) {
            return;
        }

        // 落子
        this.placePiece(row, col);
    }

    // 落子
    placePiece(row, col) {
        // 更新棋盘数据
        this.board[row][col] = this.currentPlayer;
        this.lastMove = { row, col };

        // 重新渲染
        this.render();

        // 检查是否获胜
        if (checkWin(this.board, row, col, this.currentPlayer)) {
            this.gameOver = true;
            const winner = this.currentPlayer === 1 ? '黑棋' : '白棋';
            setTimeout(() => {
                alert(`${winner}获胜！`);
            }, 100);
            return;
        }

        // 检查是否平局
        if (this.isBoardFull()) {
            this.gameOver = true;
            setTimeout(() => {
                alert('平局！');
            }, 100);
            return;
        }

        // 切换玩家
        this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
        this.updatePlayerDisplay();
    }

    // 检查棋盘是否已满
    isBoardFull() {
        for (let row = 0; row < this.boardSize; row++) {
            for (let col = 0; col < this.boardSize; col++) {
                if (this.board[row][col] === 0) {
                    return false;
                }
            }
        }
        return true;
    }

    // 更新当前玩家显示
    updatePlayerDisplay() {
        const display = document.getElementById('currentPlayer');
        if (this.currentPlayer === 1) {
            display.textContent = '⚫ 黑棋';
            display.className = 'player-black';
        } else {
            display.textContent = '⚪ 白棋';
            display.className = 'player-white';
        }
    }

    // 重新开始游戏
    restart() {
        this.init();
    }
}

// 创建游戏实例
const game = new GomokuGame('gameBoard');

// 绑定点击事件
document.getElementById('gameBoard').addEventListener('click', (e) => {
    game.handleClick(e);
});

// 绑定重新开始按钮
document.getElementById('restartBtn').addEventListener('click', () => {
    game.restart();
});
