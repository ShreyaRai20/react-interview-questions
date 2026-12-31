import { useState } from 'react'
import CodeBlock from './CodeBlock'

function FullCode({ files }) {
  const [active, setActive] = useState(0)
  const [message, setMessage] = useState('')
  const file = files[active]

  const showFile = (index) => {
    setActive(index)
    setMessage('')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(file.code)
      setMessage('Copied')
    } catch {
      setMessage('Could not copy')
    }
  }

  return (
    <div className="overflow-hidden rounded-3xl bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4">
        <div className="flex flex-wrap gap-1">
          {files.map(({ name }, i) => (
            <button
              key={name}
              aria-pressed={i === active}
              onClick={() => showFile(i)}
              className={`min-h-11 rounded-full px-4 text-sm font-bold ${i === active ? 'bg-ink text-white' : 'hover:bg-haze'}`}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span aria-live="polite">{message}</span>
          <button
            onClick={copy}
            className="min-h-11 rounded-full bg-white px-4 font-bold hover:bg-haze"
          >
            Copy code
          </button>
        </div>
      </div>
      <CodeBlock
        key={file.name}
        code={file.code}
        label={`Full code: ${file.name}`}
        className="max-h-[560px]"
      />
    </div>
  )
}

export default FullCode
