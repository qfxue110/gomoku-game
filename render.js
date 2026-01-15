// 渲染模块 - 负责绘制棋盘和棋子

// 渲染常量定义
const RENDER_CONSTANTS = {
    STAR_POINT_RADIUS: 4,           // 星位点半径
    PIECE_RADIUS_RATIO: 0.4,        // 棋子半径与格子大小的比例
    PIECE_SHADOW_OFFSET: 2,         // 棋子阴影偏移
    PIECE_SHADOW_OPACITY: 0.3,      // 棋子阴影透明度
    HIGHLIGHT_RADIUS: 5,            // 最后一步高亮标记半径
    HIGHLIGHT_COLOR: '#ff4444',     // 最后一步高亮颜色
    BOARD_COLOR: '#e8c48b',         // 棋盘颜色
    LINE_COLOR: '#5d4037',          // 网格线颜色
    LINE_WIDTH: 1,                  // 网格线宽度
    PIECE_BLACK_START: '#555',      // 黑棋渐变起始色
    PIECE_BLACK_END: '#000',        // 黑棋渐变结束色
    PIECE_WHITE_START: '#fff',      // 白棋渐变起始色
    PIECE_WHITE_END: '#ccc',        // 白棋渐变结束色
    PIECE_BORDER_WHITE: '#999',     // 白棋边框颜色
    PIECE_BORDER_WIDTH: 1,          // 棋子边框宽度
    GRADIENT_OFFSET: 0.3            // 渐变偏移比例
};

/**
 * 绘制棋盘
 * @param {CanvasRenderingContext2D} ctx - 画布上下文
 * @param {number} boardSize - 棋盘大小
 * @param {number} cellSize - 格子大小
 * @param {number} padding - 边距
 */
export function drawBoard(ctx, boardSize, cellSize, padding) {
    // 清空画布
    const canvasSize = cellSize * (boardSize - 1) + padding * 2;
    ctx.clearRect(0, 0, canvasSize, canvasSize);

    // 绘制背景
    ctx.fillStyle = RENDER_CONSTANTS.BOARD_COLOR;
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // 绘制网格线
    ctx.strokeStyle = RENDER_CONSTANTS.LINE_COLOR;
    ctx.lineWidth = RENDER_CONSTANTS.LINE_WIDTH;

    // 绘制横线和竖线
    for (let i = 0; i < boardSize; i++) {
        const pos = padding + i * cellSize;

        // 横线
        ctx.beginPath();
        ctx.moveTo(padding, pos);
        ctx.lineTo(canvasSize - padding, pos);
        ctx.stroke();

        // 竖线
        ctx.beginPath();
        ctx.moveTo(pos, padding);
        ctx.lineTo(pos, canvasSize - padding);
        ctx.stroke();
    }

    // 绘制天元和星位（动态计算星位位置）
    drawStarPoint(ctx, 7, 7, cellSize, padding);      // 天元
    drawStarPoint(ctx, 3, 3, cellSize, padding);      // 左上星位
    drawStarPoint(ctx, 3, 11, cellSize, padding);     // 左下星位
    drawStarPoint(ctx, 11, 3, cellSize, padding);     // 右上星位
    drawStarPoint(ctx, 11, 11, cellSize, padding);    // 右下星位
}

/**
 * 绘制星位点
 * @param {CanvasRenderingContext2D} ctx - 画布上下文
 * @param {number} row - 行索引
 * @param {number} col - 列索引
 * @param {number} cellSize - 格子大小
 * @param {number} padding - 边距
 */
function drawStarPoint(ctx, row, col, cellSize, padding) {
    const x = padding + col * cellSize;
    const y = padding + row * cellSize;

    ctx.beginPath();
    ctx.arc(x, y, RENDER_CONSTANTS.STAR_POINT_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = RENDER_CONSTANTS.LINE_COLOR;
    ctx.fill();
}

/**
 * 绘制棋子
 * @param {CanvasRenderingContext2D} ctx - 画布上下文
 * @param {number} row - 行索引
 * @param {number} col - 列索引
 * @param {number} player - 玩家 (1=黑棋, 2=白棋)
 * @param {number} cellSize - 格子大小
 * @param {number} padding - 边距
 */
export function drawPiece(ctx, row, col, player, cellSize, padding) {
    const x = padding + col * cellSize;
    const y = padding + row * cellSize;
    const radius = cellSize * RENDER_CONSTANTS.PIECE_RADIUS_RATIO;

    // 绘制棋子阴影
    ctx.beginPath();
    ctx.arc(
        x + RENDER_CONSTANTS.PIECE_SHADOW_OFFSET,
        y + RENDER_CONSTANTS.PIECE_SHADOW_OFFSET,
        radius, 0, Math.PI * 2
    );
    ctx.fillStyle = `rgba(0, 0, 0, ${RENDER_CONSTANTS.PIECE_SHADOW_OPACITY})`;
    ctx.fill();

    // 绘制棋子
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);

    // 创建渐变效果
    const gradient = ctx.createRadialGradient(
        x - radius * RENDER_CONSTANTS.GRADIENT_OFFSET,
        y - radius * RENDER_CONSTANTS.GRADIENT_OFFSET,
        0,
        x, y, radius
    );

    if (player === 1) {
        // 黑棋渐变
        gradient.addColorStop(0, RENDER_CONSTANTS.PIECE_BLACK_START);
        gradient.addColorStop(1, RENDER_CONSTANTS.PIECE_BLACK_END);
    } else {
        // 白棋渐变
        gradient.addColorStop(0, RENDER_CONSTANTS.PIECE_WHITE_START);
        gradient.addColorStop(1, RENDER_CONSTANTS.PIECE_WHITE_END);
    }

    ctx.fillStyle = gradient;
    ctx.fill();

    // 绘制棋子边缘
    ctx.strokeStyle = player === 1 ? RENDER_CONSTANTS.PIECE_BLACK_END : RENDER_CONSTANTS.PIECE_BORDER_WHITE;
    ctx.lineWidth = RENDER_CONSTANTS.PIECE_BORDER_WIDTH;
    ctx.stroke();
}

/**
 * 高亮最后一步
 * @param {CanvasRenderingContext2D} ctx - 画布上下文
 * @param {number} row - 行索引
 * @param {number} col - 列索引
 * @param {number} cellSize - 格子大小
 * @param {number} padding - 边距
 */
export function highlightLastMove(ctx, row, col, cellSize, padding) {
    const x = padding + col * cellSize;
    const y = padding + row * cellSize;

    // 绘制红色标记点
    ctx.beginPath();
    ctx.arc(x, y, RENDER_CONSTANTS.HIGHLIGHT_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = RENDER_CONSTANTS.HIGHLIGHT_COLOR;
    ctx.fill();
}
