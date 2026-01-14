// 渲染模块 - 负责绘制棋盘和棋子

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
    ctx.fillStyle = '#e8c48b';
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // 绘制网格线
    ctx.strokeStyle = '#5d4037';
    ctx.lineWidth = 1;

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

    // 绘制天元和星位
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
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#5d4037';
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
    const radius = cellSize * 0.4;

    // 绘制棋子阴影
    ctx.beginPath();
    ctx.arc(x + 2, y + 2, radius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fill();

    // 绘制棋子
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);

    // 创建渐变效果
    const gradient = ctx.createRadialGradient(
        x - radius * 0.3, y - radius * 0.3, 0,
        x, y, radius
    );

    if (player === 1) {
        // 黑棋渐变
        gradient.addColorStop(0, '#555');
        gradient.addColorStop(1, '#000');
    } else {
        // 白棋渐变
        gradient.addColorStop(0, '#fff');
        gradient.addColorStop(1, '#ccc');
    }

    ctx.fillStyle = gradient;
    ctx.fill();

    // 绘制棋子边缘
    ctx.strokeStyle = player === 1 ? '#000' : '#999';
    ctx.lineWidth = 1;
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
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#ff4444';
    ctx.fill();
}
