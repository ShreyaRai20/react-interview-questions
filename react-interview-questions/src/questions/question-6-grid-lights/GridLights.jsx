// #chunk
import { useEffect, useState } from 'react'

const config = [
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
]
const cells = config.flat()
const totalLights = cells.filter(Boolean).length

// #chunk
function GridLights() {
  const [order, setOrder] = useState([]) // lit cells, in click order
  const [turningOff, setTurningOff] = useState(false)

  const handleClick = (index) => {
    if (turningOff || order.includes(index)) return
    const next = [...order, index]
    setOrder(next)
    if (next.length === totalLights) setTurningOff(true)
  }

  // #chunk
  useEffect(() => {
    if (!turningOff) return
    const timer = setTimeout(() => {
      setOrder(order.slice(0, -1)) // remove the last light
      if (order.length === 1) setTurningOff(false)
    }, 300)
    return () => clearTimeout(timer)
  }, [turningOff, order])

  // #chunk
  return (
    <div
      className="mx-auto grid w-max gap-3"
      style={{ gridTemplateColumns: `repeat(${config[0].length}, 5rem)` }}
    >
      {cells.map((hasLight, index) => {
        if (!hasLight) return <span key={index} />

        const isLit = order.includes(index)
        return (
          <button
            key={index}
            aria-label={`Light ${index + 1}`}
            aria-pressed={isLit}
            onClick={() => handleClick(index)}
            className={`size-20 rounded-2xl ${isLit ? 'bg-green-600' : 'bg-white'}`}
          />
        )
      })}
    </div>
  )
}

export default GridLights
