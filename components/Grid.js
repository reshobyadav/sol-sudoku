"use client";
import { useEffect, useRef } from "react";

export default function Grid() {
  const boardRef = useRef([]);

  useEffect(() => {
    // Initialize 2D board reference
    boardRef.current = Array.from({ length: 9 }, () =>
      Array.from({ length: 9 }, () => null)
    );
  }, []);

  function isSafe(board, row, col, num) {
    const char = num.toString();

    // Row & Column
    for (let i = 0; i < 9; i++) {
      if (board[i][col].value === char) return false;
      if (board[row][i].value === char) return false;
    }

    // 3x3 subgrid
    const sr = 3 * Math.floor(row / 3);
    const sc = 3 * Math.floor(col / 3);
    for (let i = sr; i < sr + 3; i++) {
      for (let j = sc; j < sc + 3; j++) {
        if (board[i][j].value === char) return false;
      }
    }
    return true;
  }

  function helper(board, row, col) {
    if (row === 9) return true;

    let nrow, ncol;
    if (col === 8) {
      nrow = row + 1;
      ncol = 0;
    } else {
      nrow = row;
      ncol = col + 1;
    }

    if (board[row][col]?.value !== "") {
      return helper(board, nrow, ncol);
    } else {
      for (let i = 1; i <= 9; i++) {
        if (isSafe(board, row, col, i)) {
          board[row][col].value = i.toString();
          if (helper(board, nrow, ncol)) return true;
          board[row][col].value = ""; // backtrack
        }
      }
    }
    return false;
  }

  function solveSudoku() {
    helper(boardRef.current, 0, 0);
  }

  return (
    <div className="flex flex-col items-center mt-10">
      {/* Sudoku Grid */}
      <div className="grid grid-cols-9 grid-rows-9 border-4 border-black w-96 h-96">
        {Array.from({ length: 9 }).map((_, row) =>
          Array.from({ length: 9 }).map((_, col) => (
            <input
              key={`${row}-${col}`}
              type="text"
              maxLength={1}
              ref={(el) => {
                if (!boardRef.current[row]) boardRef.current[row] = [];
                boardRef.current[row][col] = el;
              }}
              className="w-full h-full text-center border border-gray-400 focus:outline-none"
            />
          ))
        )}
      </div>

      {/* Solve Button */}
      <button
        onClick={solveSudoku}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Solve Sudoku
      </button>
    </div>
  );
}
