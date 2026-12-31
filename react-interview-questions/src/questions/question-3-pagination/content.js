import { parseSolution } from '../parseSolution'
import Demo from './PaginationDemo'
import productPageSource from './ProductPage.jsx?raw'
import paginationOneSource from './PaginationOne.jsx?raw'
import paginationTwoSource from './PaginationTwo.jsx?raw'

export default {
  slug: 'pagination',
  title: 'Pagination',
  summary: 'Split a long product list into pages, in two different ways.',
  pattern: '...../...../     / .#. ',
  intro:
    'Show a long list of products ten at a time, with buttons to move between pages. There are two ways to solve it: load everything once and split it in the browser, or ask the server for one page at a time.',
  requirements: [
    'Show 10 products on each page.',
    'Show a button for every page and highlight the current one.',
    'Previous and Next move by one page.',
    'Previous is disabled on the first page and Next on the last.',
  ],
  approach: [
    { pattern: '#..../     /.....', title: 'Store the page number', text: 'The current page is the main piece of state. The visible products depend on it.' },
    { pattern: '...../.###./.....', title: 'Find where it starts', text: 'Page 1 starts at 0, page 2 at 10. The formula is (page - 1) × page size.' },
    { pattern: '#####/#..../#####', title: 'Option 1: slice', text: 'Load all products once and slice out ten. Changing pages is instant, but the first load is bigger.' },
    { pattern: '#   ./ # . /  #  ', title: 'Option 2: fetch', text: 'Ask the server for ten products on every page change. This is better for very long lists.' },
  ],
  Demo,
  wideDemo: true,
  files: [
    parseSolution('ProductPage.jsx', productPageSource, [
      ['Share the display', 'Both options look the same, so the list and page buttons live in one component. It keeps no state: it shows what it is given and reports clicks through onPageChange.'],
    ]),
    parseSolution('PaginationOne.jsx', paginationOneSource, [
      ['Option 1: load everything once', 'The empty dependency array means the request runs only when the component first appears.'],
      ['Slice out one page', 'slice picks the ten products for the current page. Math.ceil rounds up, so a last page with fewer products still gets a button.'],
    ]),
    parseSolution('PaginationTwo.jsx', paginationTwoSource, [
      ['Option 2: remember the total', 'Only ten products are loaded at a time, so the total has to come from the server and be stored too.'],
      ['Fetch when the page changes', 'page is in the dependency array, so each change sends a new request. The ignore flag drops a slow, old response that arrives after you have moved on.'],
      ['Show the result', 'There is no slicing here, because the server already returned only this page.'],
    ]),
  ],
}
