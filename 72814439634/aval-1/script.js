
const board = document.getElementById("board");
const turnText = document.getElementById("turn");

const symbols = {
    wk: "♔", wq: "♕", wr: "♖",
    wb: "♗", wn: "♘", wp: "♙",
    bk: "♚", bq: "♛", br: "♜",
    bb: "♝", bn: "♞", bp: "♟"
};

let pieces;
let selected = null;
let possibleMoves = [];
let turn = "w";
let gameOver = false;

function initialBoard() {
    return [
        ["br","bn","bb","bq","bk","bb","bn","br"],
        ["bp","bp","bp","bp","bp","bp","bp","bp"],
        [null,null,null,null,null,null,null,null],
        [null,null,null,null,null,null,null,null],
        [null,null,null,null,null,null,null,null],
        [null,null,null,null,null,null,null,null],
        ["wp","wp","wp","wp","wp","wp","wp","wp"],
        ["wr","wn","wb","wq","wk","wb","wn","wr"]
    ];
}

function restartGame() {
    pieces = initialBoard();
    selected = null;
    possibleMoves = [];
    turn = "w";
    gameOver = false;
    render();
}

function inside(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
}

function getMoves(r, c) {
    const piece = pieces[r][c];
    if (!piece) return [];

    const color = piece[0];
    const type = piece[1];
    const moves = [];

    function add(nr, nc) {
        if (!inside(nr, nc)) return false;

        const target = pieces[nr][nc];

        if (target && target[0] === color) return false;

        moves.push([nr, nc]);
        return !target;
    }

    if (type === "p") {
        const direction = color === "w" ? -1 : 1;
        const start = color === "w" ? 6 : 1;

        if (inside(r + direction, c) &&
            !pieces[r + direction][c]) {

            moves.push([r + direction, c]);

            if (r === start &&
                !pieces[r + 2 * direction][c]) {
                moves.push([r + 2 * direction, c]);
            }
        }

        for (const dc of [-1, 1]) {
            const nr = r + direction;
            const nc = c + dc;

            if (inside(nr, nc) &&
                pieces[nr][nc] &&
                pieces[nr][nc][0] !== color) {
                moves.push([nr, nc]);
            }
        }
    }

    if (type === "n") {
        const jumps = [
            [-2,-1],[-2,1],[-1,-2],[-1,2],
            [1,-2],[1,2],[2,-1],[2,1]
        ];

        jumps.forEach(([dr, dc]) =>
            add(r + dr, c + dc)
        );
    }

    if (["b","r","q"].includes(type)) {
        const directions = [];

        if (type === "b" || type === "q") {
            directions.push(
                [-1,-1],[-1,1],[1,-1],[1,1]
            );
        }

        if (type === "r" || type === "q") {
            directions.push(
                [-1,0],[1,0],[0,-1],[0,1]
            );
        }

        directions.forEach(([dr, dc]) => {
            let nr = r + dr;
            let nc = c + dc;

            while (inside(nr, nc)) {
                if (!add(nr, nc)) break;
                nr += dr;
                nc += dc;
            }
        });
    }

    if (type === "k") {
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (dr !== 0 || dc !== 0) {
                    add(r + dr, c + dc);
                }
            }
        }
    }

    return moves;
}

function handleSquare(r, c) {
    if (gameOver) return;

    const piece = pieces[r][c];

    if (selected) {
        const valid = possibleMoves.some(
            ([mr, mc]) => mr === r && mc === c
        );

        if (valid) {
            movePiece(selected[0], selected[1], r, c);
            return;
        }
    }

    if (piece && piece[0] === turn) {
        selected = [r, c];
        possibleMoves = getMoves(r, c);
    } else {
        selected = null;
        possibleMoves = [];
    }

    render();
}

function movePiece(r1, c1, r2, c2) {
    const piece = pieces[r1][c1];
    const captured = pieces[r2][c2];

    pieces[r2][c2] = piece;
    pieces[r1][c1] = null;

    // Promoção simples do peão para dama
    if (piece[1] === "p" && (r2 === 0 || r2 === 7)) {
        pieces[r2][c2] = piece[0] + "q";
    }

    selected = null;
    possibleMoves = [];

    if (captured && captured[1] === "k") {
        gameOver = true;
        turnText.textContent =
            turn === "w"
            ? "Xeque-mate! Brancas venceram!"
            : "Xeque-mate! Pretas venceram!";
        render();
        return;
    }

    turn = turn === "w" ? "b" : "w";

    turnText.textContent =
        turn === "w"
        ? "Vez das peças brancas"
        : "Vez das peças pretas";

    render();
}

function render() {
    board.innerHTML = "";

    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const square = document.createElement("div");

            square.className =
                "square " + ((r + c) % 2 === 0 ? "light" : "dark");

            if (selected &&
                selected[0] === r &&
                selected[1] === c) {
                square.classList.add("selected");
            }

            if (possibleMoves.some(
                ([mr, mc]) => mr === r && mc === c
            )) {
                square.classList.add("possible");
            }

            const piece = pieces[r][c];

            if (piece) {
                square.textContent = symbols[piece];

                square.classList.add(
                    piece[0] === "w"
                    ? "white-piece"
                    : "black-piece"
                );
            }

            square.addEventListener("click", () =>
                handleSquare(r, c)
            );

            board.appendChild(square);
        }
    }
}

restartGame();
