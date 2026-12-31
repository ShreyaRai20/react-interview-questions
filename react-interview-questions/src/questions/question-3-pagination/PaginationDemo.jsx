import { useState } from 'react'
import PaginationOne from './PaginationOne'
import PaginationTwo from './PaginationTwo'

const options = [
  { name: 'In the browser', Component: PaginationOne },
  { name: 'From the server', Component: PaginationTwo },
]

function PaginationDemo() {
  const [active, setActive] = useState(0)
  const { Component } = options[active]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-center gap-2">
        {options.map(({ name }, i) => (
          <button
            key={name}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`min-h-11 rounded-full px-5 font-bold ${i === active ? 'bg-ink text-white' : 'bg-white'}`}
          >
            {name}
          </button>
        ))}
      </div>
      <Component />
    </div>
  )
}

export default PaginationDemo
