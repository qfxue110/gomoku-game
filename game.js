// 五子棋游戏逻辑
import { drawBoard, drawPiece, highlightLastMove } from './render.js';
import { checkWin } from './utils.js';

// 游戏常量定义
const CONSTANTS = {
    BOARD_SIZE: 15,           // 棋盘行列数
    CELL_SIZE: 38,            // 格子大小
    PADDING: 19,              // 边距
    CLICK_THRESHOLD: 0.5      // 点击判定阈值（格子大小的比例）
};

class GomokuGame {
    constructor(canvasId) {
        // 验证输入
        if (!canvasId || typeof canvasId !== 'string') {
            throw new Error('canvasId 必须是非空字符串');
        }

        // 获取画布元素并检查是否存在
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            throw new Error(`找不到 ID 为 "${canvasId}" 的画布元素`);
        }

        this.ctx = this.canvas.getContext('2d');
        if (!this.ctx) {
            throw new Error('无法获取 Canvas 2D 上下文');
        }

        // 缓存 DOM 元素引用
        this.currentPlayerDisplay = null;
        this.clickHandler = null;
        this.restartHandler = null;

        // 游戏配置
        this.boardSize = CONSTANTS.BOARD_SIZE;
        this.cellSize = CONSTANTS.CELL_SIZE;
        this.padding = CONSTANTS.PADDING;

        // 游戏状态
        this.board = [];              // 棋盘数据
        this.currentPlayer = 1;       // 当前玩家 (1=黑棋, 2=白棋)
        this.gameOver = false;        // 游戏是否结束
        this.lastMove = null;         // 最后一步位置
        this.moveCount = 0;           // 落子计数（用于优化平局判断）

        // 事件监听器清理标志
        this.eventListenersAttached = false;

        // 初始化游戏
        this.init();
    }

    // 初始化游戏
    init() {
        try {
            // 初始化棋盘数组
            this.board = Array(this.boardSize).fill(null)
                .map(() => Array(this.boardSize).fill(0));

            // 重置游戏状态
            this.currentPlayer = 1;
            this.gameOver = false;
            this.lastMove = null;
            this.moveCount = 0;

            // 绘制棋盘
            this.render();

            // 更新玩家显示
            this.updatePlayerDisplay();
        } catch (error) {
            console.error('初始化游戏失败:', error);
            throw error;
        }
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

        try {
            // 获取点击位置
            const rect = this.canvas.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            // 计算最近的交叉点（使用 Math.round 并检查点击距离）
            const col = Math.round((x - this.padding) / this.cellSize);
            const row = Math.round((y - this.padding) / this.cellSize);

            // 检查位置是否有效
            if (row < 0 || row >= this.boardSize || col < 0 || col >= this.boardSize) {
                return;
            }

            // 检查点击是否在有效范围内（防止边缘误触）
            const targetX = this.padding + col * this.cellSize;
            const targetY = this.padding + row * this.cellSize;
            const distance = Math.sqrt((x - targetX) ** 2 + (y - targetY) ** 2);

            if (distance > this.cellSize * CONSTANTS.CLICK_THRESHOLD) {
                return; // 点击距离交叉点太远，忽略
            }

            // 检查位置是否已有棋子
            if (this.board[row][col] !== 0) {
                return;
            }

            // 落子
            this.placePiece(row, col);
        } catch (error) {
            console.error('处理点击事件失败:', error);
        }
    }

    // 落子
    placePiece(row, col) {
        try {
            // 更新棋盘数据
            this.board[row][col] = this.currentPlayer;
            this.lastMove = { row, col };
            this.moveCount++;

            // 重新渲染
            this.render();

            // 检查是否获胜
            if (checkWin(this.board, row, col, this.currentPlayer)) {
                this.gameOver = true;
                const winner = this.currentPlayer === 1 ? '黑棋' : '白棋';
                // 使用同步方式显示结果，避免竞态条件
                alert(`${winner}获胜！`);
                return;
            }

            // 检查是否平局（使用计数器优化性能）
            if (this.moveCount >= this.boardSize * this.boardSize) {
                this.gameOver = true;
                alert('平局！');
                return;
            }

            // 切换玩家
            this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
            this.updatePlayerDisplay();
        } catch (error) {
            console.error('落子失败:', error);
            // 回滚状态
            this.board[row][col] = 0;
            this.moveCount--;
            if (this.lastMove && this.lastMove.row === row && this.lastMove.col === col) {
                this.lastMove = null;
            }
        }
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
        try {
            // 使用缓存的 DOM 引用，避免重复查询
            if (!this.currentPlayerDisplay) {
                this.currentPlayerDisplay = document.getElementById('currentPlayer');
            }

            if (!this.currentPlayerDisplay) {
                console.warn('找不到 currentPlayer 显示元素');
                return;
            }

            if (this.currentPlayer === 1) {
                this.currentPlayerDisplay.textContent = '⚫ 黑棋';
                this.currentPlayerDisplay.className = 'player-black';
            } else {
                this.currentPlayerDisplay.textContent = '⚪ 白棋';
                this.currentPlayerDisplay.className = 'player-white';
            }
        } catch (error) {
            console.error('更新玩家显示失败:', error);
        }
    }

    // 重新开始游戏
    restart() {
        try {
            this.init();
        } catch (error) {
            console.error('重新开始游戏失败:', error);
        }
    }

    // 销毁游戏实例，清理资源
    destroy() {
        // 移除事件监听器
        if (this.clickHandler && this.canvas) {
            this.canvas.removeEventListener('click', this.clickHandler);
            this.clickHandler = null;
        }
        if (this.restartHandler && this.restartBtn) {
            this.restartBtn.removeEventListener('click', this.restartHandler);
            this.restartHandler = null;
        }
        this.eventListenersAttached = false;
    }

    // 初始化事件监听器
    initEventListeners() {
        if (this.eventListenersAttached) {
            return; // 已经初始化过，避免重复绑定
        }

        try {
            // 绑定点击事件
            this.clickHandler = (e) => this.handleClick(e);
            this.canvas.addEventListener('click', this.clickHandler);

            // 绑定重新开始按钮
            this.restartBtn = document.getElementById('restartBtn');
            if (this.restartBtn) {
                this.restartHandler = () => this.restart();
                this.restartBtn.addEventListener('click', this.restartHandler);
            } else {
                console.warn('找不到 restartBtn 元素');
            }

            this.eventListenersAttached = true;
        } catch (error) {
            console.error('初始化事件监听器失败:', error);
        }
    }
}

// 创建游戏实例
let game;
try {
    game = new GomokuGame('gameBoard');
    game.initEventListeners();
} catch (error) {
    console.error('创建游戏实例失败:', error);
    // 显示友好的错误信息
    document.addEventListener('DOMContentLoaded', () => {
        const container = document.querySelector('.game-container');
        if (container) {
            const errorMsg = document.createElement('div');
            errorMsg.style.cssText = 'color: red; text-align: center; padding: 20px;';
            errorMsg.textContent = '游戏初始化失败，请刷新页面重试。';
            container.prepend(errorMsg);
        }
    });
}
