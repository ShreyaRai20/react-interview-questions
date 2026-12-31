import { parseSolution } from '../parseSolution'
import Demo from './MemoryGame'
import source from './MemoryGame.jsx?raw'

export default {
  slug: 'memory-game',
  title: 'Memory Game',
  summary: 'Flip two cards at a time and find all the pairs.',
  pattern: '.#../..../..#.',
  intro:
    'Build a card matching game. All cards start face down. Flip two at a time: a pair stays open, and two different cards turn back after a second. Five wrong guesses end the game.',
  requirements: [
    'Let the player choose a grid from 2 × 2 to 10 × 10.',
    'Shuffle the cards for every new game.',
    'Matching cards stay open. Others close after one second.',
    'Only two cards can be open while checking.',
    'Finding every pair wins. Five wrong guesses lose.',
  ],
  approach: [
    { pattern: '#.#/.#./#.#', title: 'Make shuffled pairs', text: 'Create each number twice, then shuffle the list.' },
    { pattern: '.../#.#/...', title: 'Track positions', text: 'Two cards share a number, so remember open and matched cards by position, not by number.' },
    { pattern: '#.#/   /...', title: 'Compare two cards', text: 'On the second flip, compare the numbers. A match is saved, anything else is a wrong guess.' },
    { pattern: '###/###/###', title: 'Work out the result', text: 'The game is won when all cards are matched and lost at five wrong guesses.' },
  ],
  Demo,
  files: [
    parseSolution('MemoryGame.jsx', source, [
      ['Create the cards', 'Half the grid size gives the number of pairs. The Fisher-Yates shuffle swaps each card with a random earlier one, which gives every order the same chance. Odd grids have one empty space.'],
      ['Set up the state', 'flipped and solved hold card positions. Won and lost are worked out from the state instead of being stored.'],
      ['Close cards after a second', 'When two different cards are open, a timer closes them. The cleanup cancels the timer if the player starts a new game first.'],
      ['Handle a click and a new game', 'The first check ignores clicks that should do nothing. The second card is compared with the first, and ends as a match or a wrong guess.'],
      ['Draw the game', 'Each card shows its number only when it is open. Colour shows whether it is hidden, open or matched.'],
    ]),
  ],
}
