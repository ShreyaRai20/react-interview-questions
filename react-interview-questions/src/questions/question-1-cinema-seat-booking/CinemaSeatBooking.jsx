// #chunk
import { useState } from 'react'

const defaultLayout = { rows: 8, seatsPerRow: 16, aislePosition: 8 }

const defaultSeatTypes = [
  { name: 'Regular', price: 150, rows: [0, 1, 2], color: 'bg-sky-200' },
  { name: 'Premium', price: 250, rows: [3, 4, 5], color: 'bg-purple-200' },
  { name: 'VIP', price: 350, rows: [6, 7], color: 'bg-amber-200' },
]

// #chunk
const createSeats = (layout, seatTypes) =>
  Array.from({ length: layout.rows }, (_, row) => {
    const letter = String.fromCharCode(65 + row) // 65 is 'A'
    const type = seatTypes.find((t) => t.rows.includes(row)) ?? seatTypes[0]

    return Array.from({ length: layout.seatsPerRow }, (_, i) => ({
      id: `${letter}${i + 1}`,
      number: i + 1,
      price: type.price,
      color: type.color,
    }))
  })

// #chunk
function CinemaSeatBooking({
  layout = defaultLayout,
  seatTypes = defaultSeatTypes,
  bookedSeats = [],
  currency = 'Rs',
  onBookingComplete,
}) {
  const [booked, setBooked] = useState(bookedSeats)
  const [selected, setSelected] = useState([])

  const rows = createSeats(layout, seatTypes)
  const selectedSeats = rows.flat().filter((seat) => selected.includes(seat.id))
  const total = selectedSeats.reduce((sum, seat) => sum + seat.price, 0)

  // #chunk
  const toggleSeat = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((seatId) => seatId !== id) : [...prev, id]
    )
  }

  const handleBooking = () => {
    onBookingComplete?.({ seatIds: selected, totalPrice: total })
    setBooked([...booked, ...selected])
    setSelected([])
  }

  // #chunk
  const renderSeat = (seat) => {
    const isBooked = booked.includes(seat.id)
    const isSelected = selected.includes(seat.id)
    const color = isBooked
      ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
      : isSelected
        ? 'bg-green-700 text-white'
        : seat.color

    return (
      <button
        key={seat.id}
        disabled={isBooked}
        aria-pressed={isSelected}
        aria-label={`Seat ${seat.id}, ${currency} ${seat.price}`}
        onClick={() => toggleSeat(seat.id)}
        className={`size-9 rounded-t-lg text-xs font-bold ${color}`}
      >
        {seat.number}
      </button>
    )
  }

  // #chunk
  return (
    <div className="space-y-6">
      <div className="overflow-x-auto pb-2">
        <div className="mx-auto w-max space-y-2">
          <p className="ml-10 rounded-full bg-gray-300 text-center text-sm">
            Screen
          </p>
          {rows.map((row, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span className="w-8 font-bold">{String.fromCharCode(65 + i)}</span>
              {row.slice(0, layout.aislePosition).map(renderSeat)}
              <span className="w-6" />
              {row.slice(layout.aislePosition).map(renderSeat)}
            </div>
          ))}
        </div>
      </div>

      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        {[
          ...seatTypes.map((type) => ({
            label: `${type.name} (${currency} ${type.price})`,
            color: type.color,
          })),
          { label: 'Selected', color: 'bg-green-700' },
          { label: 'Booked', color: 'bg-gray-300' },
        ].map(({ label, color }) => (
          <li key={label} className="flex items-center gap-2">
            <span className={`size-5 rounded-t-md ${color}`} />
            {label}
          </li>
        ))}
      </ul>

      <p className="text-center" aria-live="polite">
        {selected.length > 0
          ? `Selected: ${selected.join(', ')}`
          : 'Pick a seat to start'}
      </p>
      <button
        onClick={handleBooking}
        disabled={selected.length === 0}
        className="mx-auto block rounded-full bg-green-700 px-6 py-3 font-bold text-white disabled:bg-gray-300 disabled:text-gray-600"
      >
        Book seats: {currency} {total}
      </button>
    </div>
  )
}

export default CinemaSeatBooking
