# 五子棋游戏 🎮

一个基于 HTML5 Canvas 的经典五子棋网页游戏，支持双人对战。

![五子棋](https://img.shields.io/badge/五子棋-网页游戏-blue)
![HTML5](https://img.shields.io/badge/HTML5-Canvas-orange)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)

## 项目简介

这是一个纯前端实现的五子棋游戏，使用原生 JavaScript 开发，无需任何依赖库。游戏采用 HTML5 Canvas 技术绘制棋盘和棋子，界面简洁美观，操作流畅。

## 功能特性

- ✅ 标准 15×15 棋盘
- ✅ 黑白双方轮流落子
- ✅ 自动判断胜负（五子连珠）
- ✅ 自动判断平局
- ✅ 高亮显示最后一步落子位置
- ✅ 显示当前执棋方
- ✅ 一键重新开始游戏

## 游戏规则

1. **黑棋先行** - 游戏开始时黑方先手
2. **轮流落子** - 双方交替在棋盘交叉点上放置棋子
3. **五子获胜** - 先在横、竖、斜任意方向连成五子者获胜
4. **平局判定** - 棋盘填满仍未分出胜负则为平局

## 技术栈

- **HTML5** - 页面结构
- **CSS3** - 样式设计
- **JavaScript (ES6+)** - 游戏逻辑实现
- **Canvas API** - 棋盘和棋子绘制

## 项目结构

```
gomoku-game/
├── index.html    # 主页面
├── style.css     # 样式文件
├── game.js       # 游戏核心逻辑
├── render.js     # 渲染相关功能
├── utils.js      # 工具函数
└── README.md     # 项目说明
```

## 快速开始

### 方式一：直接打开

1. 克隆或下载本项目
2. 用浏览器打开 `index.html` 文件即可开始游戏

### 方式二：本地服务器

```bash
# 进入项目目录
cd gomoku-game

# 使用 Python 启动简单 HTTP 服务器
python -m http.server 8000

# 或使用 Node.js 的 http-server
npx http-server

# 在浏览器中访问
# http://localhost:8000
```

## 核心实现

### 游戏类 (GomokuGame)

- 管理游戏状态（棋盘数据、当前玩家、游戏是否结束）
- 处理点击事件和落子逻辑
- 判断胜负和平局
- 渲染游戏画面

### 胜负判断 (checkWin)

从落子位置向四个方向（横、竖、左斜、右斜）检查是否连成五子。

### 渲染模块 (render.js)

- `drawBoard()` - 绘制棋盘网格
- `drawPiece()` - 绘制棋子
- `highlightLastMove()` - 高亮最后一步

## 截图预览

> 游戏界面包含棋盘、状态显示和操作按钮

## 待优化功能

- [ ] 添加音效
- [ ] 添加落子提示（显示可行位置）
- [ ] 实现悔棋功能
- [ ] 添加游戏记录回放
- [ ] 实现 AI 对战模式
- [ ] 支持自定义棋盘大小
- [ ] 添加计时功能

## 许可证

MIT License

## 作者

qfxue110

---

享受游戏！🎉
