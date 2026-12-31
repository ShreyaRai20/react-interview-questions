// #chunk
import { useState } from 'react'

const createBoard = (n) =>
  Array.from({ length: n }, () => Array(n).fill(null))

// #chunk
function checkWinner(board) {
  const n = board.length
  const lines = [
    ...board, // rows
    ...board.map((_, j) => board.map((row) => row[j])), // columns
    board.map((row, i) => row[i]), // diagonal
    board.map((row, i) => row[n - 1 - i]), // other diagonal
  ]

  const line = lines.find(
    (cells) => cells[0] && cells.every((cell) => cell === cells[0])
  )
  return line ? line[0] : null
}

// #chunk
function TicTacToe() {
  const [size, setSize] = useState(3)
  const [board, setBoard] = useState(() => createBoard(3))
  const [xTurn, setXTurn] = useState(true)

  const winner = checkWinner(board)
  const isDraw = !winner && board.flat().every(Boolean)

  // #chunk
  const handleClick = (i, j) => {
    if (board[i][j] || winner) return
    const next = board.map((row) => [...row])
    next[i][j] = xTurn ? 'X' : 'O'
    setBoard(next)
    setXTurn(!xTurn)
  }

  const reset = (n) => {
    setSize(n)
    setBoard(createBoard(n))
    setXTurn(true)
  }

  // #chunk
  const status = winner
    ? `${winner} wins!`
    : isDraw
      ? 'Draw'
      : `${xTurn ? 'X' : 'O'} to play`

  return (
    <div className="flex flex-col items-center gap-5">
      <label>
        Board size{' '}
        <select
          value={size}
          onChange={(e) => reset(Number(e.target.value))}
          className="rounded-lg bg-white px-3 py-2"
        >
          {[3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <option key={n} value={n}>{n} × {n}</option>
          ))}
        </select>
      </label>
      <p className="text-lg font-bold" aria-live="polite">{status}</p>

      <div
        className="grid w-full gap-2"
        style={{
          gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
          maxWidth: size * 88,
        }}
      >
        {board.map((row, i) =>
          row.map((cell, j) => (
            <button
              key={`${i}-${j}`}
              aria-label={`Row ${i + 1}, column ${j + 1}: ${cell ?? 'empty'}`}
              onClick={() => handleClick(i, j)}
              className={`aspect-square rounded-xl bg-white text-2xl font-bold ${cell === 'X' ? 'text-pink-700' : 'text-blue-700'}`}
            >
              {cell}
            </button>
          ))
        )}
      </div>

      <button
        onClick={() => reset(size)}
        className="rounded-full bg-gray-800 px-6 py-3 font-bold text-white"
      >
        Reset
      </button>
    </div>
  )
}

export default TicTacToe
