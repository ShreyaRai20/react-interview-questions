import { parseSolution } from '../parseSolution'
import Demo from './ProgressDemo'
import progressBarSource from './ProgressBar.jsx?raw'
import progressDemoSource from './ProgressDemo.jsx?raw'

export default {
  slug: 'progress-bar',
  title: 'Progress Bar',
  summary: 'Fill a bar from 0 to 100 and say when it is done.',
  pattern: '###../###..',
  intro:
    'Build a reusable progress bar. It takes a value, shows it as a percentage and tells its parent when it reaches 100. It should also be clear to people who use a screen reader.',
  requirements: [
    'Show the percentage in the middle of the bar.',
    'Keep the value between 0 and 100, even if the prop is not.',
    'Call onComplete when it reaches 100.',
    'Use the progressbar role and its aria values.',
  ],
  approach: [
    { pattern: '#..../#....', title: 'Let the parent decide', text: 'The bar only displays a value. The parent decides how that value grows.' },
    { pattern: '###../###..', title: 'Limit the value', text: 'Use Math.min and Math.max so the bar never goes below 0 or above 100.' },
    { pattern: '####./####.', title: 'Scale the bar', text: 'Use transform instead of width. The browser can draw it without working out the layout again.' },
    { pattern: '#####/#####', title: 'Stop at the end', text: 'Tell the parent at 100, and clear the timer so it does not run forever.' },
  ],
  Demo,
  files: [
    parseSolution('ProgressBar.jsx', progressBarSource, [
      ['Limit the value', 'percent is worked out from the prop on each render. There is no need to copy the prop into state.'],
      ['Tell the parent it is done', 'The effect calls onComplete when the bar reaches 100. The ?. makes the prop optional.'],
      ['Draw an accessible bar', 'scaleX stretches the bar from the left edge. The role and aria values let screen readers announce the progress.'],
    ]),
    parseSolution('ProgressDemo.jsx', progressDemoSource, [
      ['Run a timer', 'The value goes up by one every 100 milliseconds. Returning clearInterval stops the timer when the bar is done or the page changes.'],
      ['Finish and restart', 'useCallback keeps the same function between renders, so the effect inside ProgressBar does not run without a reason.'],
    ]),
  ],
}
