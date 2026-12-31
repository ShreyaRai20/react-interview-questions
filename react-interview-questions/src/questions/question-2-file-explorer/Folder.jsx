// #chunk
import { useState } from 'react'

function Folder({ node, onInsert }) {
  const [isOpen, setIsOpen] = useState(false)
  const [adding, setAdding] = useState(null) // null, 'folder' or 'file'

  if (!node.isFolder) {
    return <p className="py-1.5">📄 {node.name}</p>
  }

  // #chunk
  const startAdding = (type) => {
    setIsOpen(true)
    setAdding(type)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') setAdding(null)

    const name = e.target.value.trim()
    if (e.key === 'Enter' && name) {
      onInsert(node.id, name, adding === 'folder')
      setAdding(null)
    }
  }

  // #chunk
  const buttonStyle = 'rounded-lg bg-white px-2 py-1 text-sm'

  return (
    <div>
      <div className="mt-1.5 flex max-w-sm items-center gap-1.5 rounded-lg bg-gray-200 p-1.5">
        <button
          className="flex-1 text-left"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '📂' : '📁'} {node.name}
        </button>
        <button className={buttonStyle} onClick={() => startAdding('folder')}>
          Folder +
        </button>
        <button className={buttonStyle} onClick={() => startAdding('file')}>
          File +
        </button>
      </div>

      {isOpen && (
        <div className="pl-6">
          {adding && (
            <input
              autoFocus
              className="mt-1.5 rounded border px-2 py-1"
              aria-label={`New ${adding} name`}
              placeholder={`New ${adding} name`}
              onKeyDown={handleKeyDown}
              onBlur={() => setAdding(null)}
            />
          )}
          {node.items.map((child) => (
            <Folder key={child.id} node={child} onInsert={onInsert} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Folder
