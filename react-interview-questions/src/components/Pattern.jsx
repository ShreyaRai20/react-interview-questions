// Draws a small picture from text rows: '#' is dark, '.' is white, ' ' is empty.
// Example: "#../.#./..#"
function Pattern({ rows, className = 'h-20' }) {
  const grid = rows.split('/')
  const width = Math.max(...grid.map((row) => row.length))

  return (
    <svg
      aria-hidden="true"
      preserveAspectRatio="xMinYMid"
      viewBox={`0 0 ${width * 10 - 1} ${grid.length * 10 - 1}`}
      className={`w-auto max-w-full self-start ${className}`}
    >
      {grid.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === ' ' ? null : (
            <rect
              key={`${x}-${y}`}
              x={x * 10}
              y={y * 10}
              width="9"
              height="9"
              rx="2.5"
              className={cell === '#' ? 'fill-ink' : 'fill-white'}
            />
          )
        )
      )}
    </svg>
  )
}

export default Pattern
