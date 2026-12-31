// #chunk
import { useCallback, useEffect, useState } from 'react'
import ProgressBar from './ProgressBar'

function ProgressDemo() {
  const [value, setValue] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (done) return
    const timer = setInterval(() => setValue((prev) => prev + 1), 100)
    return () => clearInterval(timer)
  }, [done])

  // #chunk
  const handleComplete = useCallback(() => setDone(true), [])

  const restart = () => {
    setValue(0)
    setDone(false)
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <ProgressBar value={value} onComplete={handleComplete} />
      <p aria-live="polite">{done ? 'Complete!' : 'Loading...'}</p>
      <button
        onClick={restart}
        className="rounded-full bg-gray-800 px-6 py-3 font-bold text-white"
      >
        Restart
      </button>
    </div>
  )
}

export default ProgressDemo
