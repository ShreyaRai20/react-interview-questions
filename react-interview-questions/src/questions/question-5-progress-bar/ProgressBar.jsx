// #chunk
import { useEffect } from 'react'

const MIN = 0
const MAX = 100

function ProgressBar({ value = 0, onComplete }) {
  const percent = Math.min(MAX, Math.max(MIN, value))

  // #chunk
  useEffect(() => {
    if (percent === MAX) onComplete?.()
  }, [percent, onComplete])

  // #chunk
  return (
    <div className="relative h-8 w-full overflow-hidden rounded-full bg-white">
      <div
        role="progressbar"
        aria-label="Loading progress"
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuenow={percent}
        className="h-full origin-left bg-green-400"
        style={{ transform: `scaleX(${percent / MAX})` }}
      />
      <span className="absolute inset-0 grid place-items-center font-bold">
        {percent.toFixed()}%
      </span>
    </div>
  )
}

export default ProgressBar
