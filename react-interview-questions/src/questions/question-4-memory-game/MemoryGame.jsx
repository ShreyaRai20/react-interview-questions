// #chunk
import { useEffect, useState } from 'react'

const MAX_MISTAKES = 5

const createCards = (size) => {
  const pairCount = Math.floor((size * size) / 2)
  const numbers = Array.from({ length: pairCount }, (_, i) => i + 1)
  const cards = [...numbers, ...numbers]

  // Fisher-Yates shuffle
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cards[i], cards[j]] = [cards[j], cards[i]]
  }
  return cards
}

// #chunk
function MemoryGame() {
  const [size, setSize] = useState(4)
  const [cards, setCards] = useState(() => createCards(4))
  const [flipped, setFlipped] = useState([]) // positions of open cards
  const [solved, setSolved] = useState([]) // positions of matched cards
  const [mistakes, setMistakes] = useState(0)

  const won = solved.length === cards.length
  const lost = mistakes >= MAX_MISTAKES

  // #chunk
  useEffect(() => {
    if (flipped.length < 2) return
    const timer = setTimeout(() => setFlipped([]), 1000)
    return () => clearTimeout(timer)
  }, [flipped])

  // #chunk
  const handleClick = (index) => {
    const isOpen = flipped.includes(index) || solved.includes(index)
    if (won || lost || isOpen || flipped.length === 2) return

    if (flipped.length === 0) {
      setFlipped([index])
      return
    }

    const [first] = flipped
    if (cards[first] === cards[index]) {
      setSolved([...solved, first, index])
      setFlipped([])
    } else {
      setFlipped([first, index])
      setMistakes(mistakes + 1)
    }
  }

  const startGame = (newSize) => {
    setSize(newSize)
    setCards(createCards(newSize))
    setFlipped([])
    setSolved([])
    setMistakes(0)
  }

  // #chunk
  const status = won
    ? 'You won!'
    : lost
      ? 'Game over'
      : `Wrong guesses left: ${MAX_MISTAKES - mistakes}`

  return (
    <div className="flex flex-col items-center gap-5">
      <label>
        Grid size{' '}
        <select
          value={size}
          onChange={(e) => startGame(Number(e.target.value))}
          className="rounded-lg bg-white px-3 py-2"
        >
          {[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <option key={n} value={n}>{n} × {n}</option>
          ))}
        </select>
      </label>
      <p className="text-lg font-bold" aria-live="polite">{status}</p>

      <div
        className="grid w-full gap-2"
        style={{
          gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
          maxWidth: size * 80,
        }}
      >
        {cards.map((number, index) => {
          const isSolved = solved.includes(index)
          const isOpen = isSolved || flipped.includes(index)
          const color = isSolved
            ? 'bg-green-700 text-white'
            : isOpen
              ? 'bg-sky-700 text-white'
              : 'bg-white'

          return (
            <button
              key={index}
              aria-label={`Card ${index + 1}: ${isOpen ? number : 'hidden'}`}
              onClick={() => handleClick(index)}
              className={`aspect-square rounded-xl text-xl font-bold ${color}`}
            >
              {isOpen ? number : '?'}
            </button>
          )
        })}
      </div>

      <button
        onClick={() => startGame(size)}
        className="rounded-full bg-gray-800 px-6 py-3 font-bold text-white"
      >
        New game
      </button>
    </div>
  )
}

export default MemoryGame
