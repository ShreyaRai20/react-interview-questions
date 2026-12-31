import { parseSolution } from '../parseSolution'
import Demo from './CinemaDemo'
import source from './CinemaSeatBooking.jsx?raw'

export default {
  slug: 'cinema-seat-booking',
  title: 'Cinema Seat Booking',
  summary: 'Pick seats on a cinema map and see the total price.',
  pattern: '.. ../.# #./.. ..',
  intro:
    'Build a seat map for a cinema hall. People can pick free seats, see the total price and book them. The hall size, prices and booked seats should come in as props, so the same component works for any hall.',
  requirements: [
    'Show seats in lettered rows with an aisle in the middle.',
    'Regular, Premium and VIP rows have different prices and colours.',
    'Clicking a free seat selects it. Clicking again removes it.',
    'Booked seats cannot be clicked.',
    'Show the selected seats and total, and mark them as booked at the end.',
  ],
  approach: [
    { pattern: '.../.../...', title: 'Build the seats', text: 'Create a 2D array from the layout. Give each seat an id like A1 and the price of its row.' },
    { pattern: '.../.#./..#', title: 'Store only ids', text: 'Keep two lists in state: booked ids and selected ids. The seats themselves never change.' },
    { pattern: '#../##./###', title: 'Work out the total', text: 'Find the selected seats and add up their prices on each render.' },
    { pattern: '###/###/###', title: 'Book the seats', text: 'Move the selected ids into the booked list, then clear the selection.' },
  ],
  Demo,
  wideDemo: true,
  files: [
    parseSolution('CinemaSeatBooking.jsx', source, [
      ['Set the default hall', 'The layout and seat types are plain data outside the component. Changing a price or adding a seat type needs no change to the logic.'],
      ['Create the seats', 'The outer array makes the rows and the inner one makes the seats. The row number becomes a letter, and the row also decides the seat type and price.'],
      ['Keep the state small', 'Only the booked and selected ids are stored. The selected seats and the total are worked out from them, so they always match.'],
      ['Select and book', 'toggleSeat adds or removes one id. Booking tells the parent what was booked, moves the ids to the booked list and clears the selection.'],
      ['Draw one seat', 'Each seat checks whether it is booked or selected and picks its colour. A disabled button stops clicks on booked seats.'],
      ['Put the page together', 'Each row is cut in two at the aisle with slice. The legend uses the same seat types, so its prices and colours always match the map.'],
    ]),
  ],
}
