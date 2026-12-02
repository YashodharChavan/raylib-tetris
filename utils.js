const r = require("raylib");

const getWindowWidth = (config, grid) => {
    const { padding, gap, previewCellScale, cellSize } = config;
    const { cols } = grid;

    return (
        3 * padding + cols * (cellSize + gap) + previewCellScale * cellSize * 4
    );
};

const getWindowHeight = (config, grid) => {
    const { padding, gap, cellSize } = config;
    const { rows } = grid;

    return 2 * padding + rows * (cellSize + gap);
};

const initializeWindow = (config, grid, FPS) => {
    return {
        width: getWindowWidth(config, grid),
        height: getWindowHeight(config, grid),
        FPS,
    };
};

const initializeGameBoard = (grid) => {
    const gameBoard = [];

    for (let i = 0; i < grid.rows; i++) {
        const gameBoardRow = [];
        for (let j = 0; j < grid.cols; j++) {
            gameBoardRow.push(0);
        }
        gameBoard.push(gameBoardRow);
    }

    return gameBoard;
};

const initializePieceCenter = (grid) => {
    return {
        x: Math.floor(grid.cols / 2),
        y: 1,
    };
};

const getLowestOccupiedCellRows = (config) => {
    const { currPiece } = config;

    const pieceRows = currPiece.length;
    const pieceCols = currPiece[0].length;

    const lowestCellRows = Array(pieceCols).fill(-1);

    for (let col = 0; col < pieceCols; col++) {
        for (let row = 0; row < pieceRows; row++) {
            if (currPiece[row][col]) lowestCellRows[col] = row;
        }
    }

    return lowestCellRows;
};

const canPieceMoveDown = (gameBoard, config, pieceCenter) => {
    const { currPiece } = config;
    const pieceRows = currPiece.length;

    if (pieceCenter.y + pieceRows > gameBoard.length) return false;

    const startCol = pieceCenter.x - 1;
    const startRow = pieceCenter.y - 1;
    const lowestCellRows = getLowestOccupiedCellRows(config);

    for (let idx = 0; idx < currPiece[0].length; idx++) {
        const targetRow = startRow + lowestCellRows[idx] + 1;
        const targetCol = startCol + idx;

        if (lowestCellRows[idx] !== -1 && gameBoard[targetRow][targetCol]) {
            return false;
        }
    }

    return true;
};

const rotateRight = (bitmap) => {
    const rows = bitmap.length;
    const cols = bitmap[0].length;

    const rotated = [];

    for (let row = 0; row < cols; row++) {
        const rotatedRow = [];

        for (let col = 0; col < rows; col++) {
            rotatedRow[col] = bitmap[rows - 1 - col][row];
        }

        rotated.push(rotatedRow);
    }

    return rotated;
};

const shouldClearRow = (gameBoard, row) => {
    const cols = gameBoard[0].length;

    for (let i = 0; i < cols; i++) {
        if (!gameBoard[row][i]) return false;
    }

    return true;
};

const moveCellsDown = (gameBoard, row) => {
    const cols = gameBoard[0].length;

    for (let y = row; y >= 1; y--) {
        for (let x = 0; x < cols; x++) {
            gameBoard[y][x] = gameBoard[y - 1][x];
        }
    }
};

const drawCenteredText = (text, screenWidth, y, fontSize, color) => {
    const textWidth = r.MeasureText(text, fontSize);
    const x = (screenWidth - textWidth) / 2;

    r.DrawText(text, x, y, fontSize, color);
};

const checkGameOver = (gameBoard) => {
    const cols = gameBoard[0].length;

    for (let i = 0; i < cols; i++) {
        if (gameBoard[0][i]) return true;
    }

    return false;
};

const checkPieceOverlap = (gameBoard, pieceCenter, currPiece) => {
    const startRow = pieceCenter.y - 1;
    const startCol = pieceCenter.x - 1;

    const pieceRows = currPiece.length;
    const pieceCols = currPiece[0].length;

    for (let y = 0; y < pieceRows; y++) {
        for (let x = 0; x < pieceCols; x++) {
            if (gameBoard[startRow + y][startCol + x] !== 0) return true;
        }
    }

    return false;
};

module.exports = {
    initializeWindow,
    initializeGameBoard,
    initializePieceCenter,
    canPieceMoveDown,
    rotateRight,
    shouldClearRow,
    moveCellsDown,
    drawCenteredText,
    checkGameOver,
    checkPieceOverlap,
};
