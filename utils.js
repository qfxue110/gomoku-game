// 工具模块 - 提供游戏判断等辅助功能

/**
 * 检查是否获胜
 * @param {number[][]} board - 棋盘数据
 * @param {number} row - 最后落子的行
 * @param {number} col - 最后落子的列
 * @param {number} player - 当前玩家
 * @returns {boolean} 是否获胜
 */
export function checkWin(board, row, col, player) {
    const boardSize = board.length;

    // 检查四个方向：横、竖、左斜、右斜
    const directions = [
        [[0, 1], [0, -1]],    // 横向
        [[1, 0], [-1, 0]],    // 竖向
        [[1, 1], [-1, -1]],   // 左斜
        [[1, -1], [-1, 1]]    // 右斜
    ];

    for (const [dir1, dir2] of directions) {
        let count = 1;  // 当前棋子计数为1

        // 向第一个方向延伸
        count += countInDirection(board, row, col, dir1[0], dir1[1], player);

        // 向第二个方向延伸
        count += countInDirection(board, row, col, dir2[0], dir2[1], player);

        // 如果连续棋子数达到5个，获胜
        if (count >= 5) {
            return true;
        }
    }

    return false;
}

/**
 * 计算指定方向上的连续棋子数
 * @param {number[][]} board - 棋盘数据
 * @param {number} row - 起始行
 * @param {number} col - 起始列
 * @param {number} rowDir - 行方向增量
 * @param {number} colDir - 列方向增量
 * @param {number} player - 玩家
 * @returns {number} 连续棋子数
 */
function countInDirection(board, row, col, rowDir, colDir, player) {
    const boardSize = board.length;
    let count = 0;
    let newRow = row + rowDir;
    let newCol = col + colDir;

    // 沿指定方向延伸，直到遇到不同的棋子或边界
    while (
        newRow >= 0 && newRow < boardSize &&
        newCol >= 0 && newCol < boardSize &&
        board[newRow][newCol] === player
    ) {
        count++;
        newRow += rowDir;
        newCol += colDir;
    }

    return count;
}

/**
 * 深拷贝棋盘数据
 * @param {number[][]} board - 原始棋盘
 * @returns {number[][]} 拷贝的棋盘
 */
export function cloneBoard(board) {
    return board.map(row => [...row]);
}

/**
 * 获取空位置列表
 * @param {number[][]} board - 棋盘数据
 * @returns {Array<{row: number, col: number}>} 空位置数组
 */
export function getEmptyPositions(board) {
    const positions = [];
    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            if (board[row][col] === 0) {
                positions.push({ row, col });
            }
        }
    }
    return positions;
}

/**
 * 评估当前局面分数（用于AI）
 * @param {number[][]} board - 棋盘数据
 * @param {number} player - 评估的玩家
 * @returns {number} 局面分数
 */
export function evaluateBoard(board, player) {
    let score = 0;
    const opponent = player === 1 ? 2 : 1;

    // 评估所有行
    score += evaluateLines(board, player, opponent, true);
    // 评估所有列
    score += evaluateLines(board, player, opponent, false);

    // 评估所有对角线
    score += evaluateDiagonals(board, player, opponent);

    return score;
}

/**
 * 评估所有行或列
 * @param {number[][]} board - 棋盘数据
 * @param {number} player - 玩家
 * @param {number} opponent - 对手
 * @param {boolean} isRow - 是否评估行
 * @returns {number} 评估分数
 */
function evaluateLines(board, player, opponent, isRow) {
    let score = 0;
    const size = board.length;

    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size - 4; j++) {
            let playerCount = 0;
            let opponentCount = 0;
            let emptyCount = 0;

            for (let k = 0; k < 5; k++) {
                const cell = isRow ? board[i][j + k] : board[j + k][i];
                if (cell === player) playerCount++;
                else if (cell === opponent) opponentCount++;
                else emptyCount++;
            }

            // 根据棋子分布给分
            if (opponentCount === 0) {
                score += getLineScore(playerCount);
            }
            if (playerCount === 0) {
                score -= getLineScore(opponentCount);
            }
        }
    }

    return score;
}

/**
 * 评估所有对角线
 * @param {number[][]} board - 棋盘数据
 * @param {number} player - 玩家
 * @param {number} opponent - 对手
 * @returns {number} 评估分数
 */
function evaluateDiagonals(board, player, opponent) {
    let score = 0;
    const size = board.length;

    // 主对角线方向
    for (let i = 0; i < size - 4; i++) {
        for (let j = 0; j < size - 4; j++) {
            score += evaluateDiagonal(board, i, j, 1, 1, player, opponent);
        }
    }

    // 副对角线方向
    for (let i = 4; i < size; i++) {
        for (let j = 0; j < size - 4; j++) {
            score += evaluateDiagonal(board, i, j, -1, 1, player, opponent);
        }
    }

    return score;
}

/**
 * 评估单条对角线
 * @param {number[][]} board - 棋盘数据
 * @param {number} startRow - 起始行
 * @param {number} startCol - 起始列
 * @param {number} rowDir - 行方向
 * @param {number} colDir - 列方向
 * @param {number} player - 玩家
 * @param {number} opponent - 对手
 * @returns {number} 评估分数
 */
function evaluateDiagonal(board, startRow, startCol, rowDir, colDir, player, opponent) {
    let playerCount = 0;
    let opponentCount = 0;
    let emptyCount = 0;

    for (let k = 0; k < 5; k++) {
        const cell = board[startRow + k * rowDir][startCol + k * colDir];
        if (cell === player) playerCount++;
        else if (cell === opponent) opponentCount++;
        else emptyCount++;
    }

    let score = 0;
    if (opponentCount === 0) {
        score += getLineScore(playerCount);
    }
    if (playerCount === 0) {
        score -= getLineScore(opponentCount);
    }

    return score;
}

/**
 * 根据连续棋子数获取分数
 * @param {number} count - 连续棋子数
 * @returns {number} 分数
 */
function getLineScore(count) {
    switch (count) {
        case 5: return 100000;
        case 4: return 10000;
        case 3: return 1000;
        case 2: return 100;
        case 1: return 10;
        default: return 0;
    }
}
