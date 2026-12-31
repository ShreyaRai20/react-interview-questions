import { parseSolution } from '../parseSolution'
import Demo from './TicTacToe'
import source from './TicTacToe.jsx?raw'

export default {
  slug: 'tic-tac-toe',
  title: 'Tic-Tac-Toe',
  summary: 'Build the classic game on a board of any size.',
  pattern: '#../.#./..#',
  intro:
    'Build a Tic-Tac-Toe game for two players on one screen. The board size can change, so the win check has to work for any size, not only 3 × 3.',
  requirements: [
    'Let the players choose a board from 3 × 3 to 10 × 10.',
    'X goes first, then turns alternate.',
    'A filled cell cannot be played again.',
    'A full row, column or diagonal wins and locks the board.',
    'A full board with no winner is a draw.',
    'Reset clears the board.',
  ],
  approach: [
    { pattern: '.../.../...', title: 'Model the board', text: 'A board is a list of rows, so use a 2D array. Every cell starts as null.' },
    { pattern: '#../.#./...', title: 'Decide what to store', text: 'Keep the board and whose turn it is. You can work out the winner from those.' },
    { pattern: '#../.##/...', title: 'Handle one move', text: 'Skip taken cells, copy the board, place the mark, then switch turns.' },
    { pattern: '#../.#./..#', title: 'Look for a line', text: 'Compare every cell in a line with its first cell. That works for any size.' },
  ],
  Demo,
  files: [
    parseSolution('TicTacToe.jsx', source, [
      ['Create an empty board', 'This helper builds a square board filled with null. Each row is made separately, so changing one row never changes another.'],
      ['Find the winner', 'Collect every row, column and diagonal into one list. A line wins when its first cell is filled and every other cell matches it.'],
      ['Keep only the state you need', 'Store the size, the board and whose turn it is. The winner and the draw are worked out on each render, so they are never out of date.'],
      ['Handle a move and a reset', 'Ignore the click if the cell is taken or the game is over. Otherwise copy the board, place the mark and switch turns.'],
      ['Show it on the screen', 'Pick the message first, then draw one button per cell. The number of grid columns comes from the board size.'],
    ]),
  ],
}
