import { parseSolution } from '../parseSolution'
import Demo from './GridLights'
import source from './GridLights.jsx?raw'

export default {
  slug: 'grid-lights',
  title: 'Grid Lights',
  summary: 'Light up every cell, then watch them turn off in reverse.',
  pattern: '#../# ./###',
  intro:
    'Build a 3 × 3 grid of lights with an empty centre. Clicking a cell turns it on. When every cell is on, they turn off one by one, starting with the last one clicked.',
  requirements: [
    'Draw the grid from a config array, where 0 means an empty space.',
    'Clicking a light turns it on.',
    'When all are on, turn them off in reverse order.',
    'Wait 300 milliseconds between lights.',
    'Ignore clicks while the lights are turning off.',
  ],
  approach: [
    { pattern: '.../. ./...', title: 'Draw from data', text: 'Flatten the config into one list. Show a button for 1 and a gap for 0.' },
    { pattern: '#../. ./...', title: 'Remember the order', text: 'Store clicked positions in a list. It says which lights are on and in what order.' },
    { pattern: '###/# #/###', title: 'Notice the last light', text: 'When the list is as long as the number of lights, start turning them off.' },
    { pattern: '###/# ./...', title: 'Undo one by one', text: 'Remove the last item every 300 milliseconds until the list is empty.' },
  ],
  Demo,
  files: [
    parseSolution('GridLights.jsx', source, [
      ['Describe the grid', 'The number of lights is counted from the config, so a different shape works without other changes.'],
      ['Turn a light on', 'The click is ignored if the light is already on or the lights are turning off. Otherwise its position goes to the end of the list.'],
      ['Turn them off in reverse', 'Each run removes the last light. That changes order, so the effect runs again and starts the next timer. It stops after the final light.'],
      ['Draw the lights', 'A zero becomes an empty span, which keeps the gap in the grid. A light is on if its position is in the list.'],
    ]),
  ],
}
