// #chunk
import { useState } from 'react'
import initialTree from './data/folderData'
import Folder from './Folder'
import insertNode from './insertNode'

function FileExplorer() {
  const [tree, setTree] = useState(initialTree)

  const handleInsert = (folderId, name, isFolder) => {
    const newNode = { id: crypto.randomUUID(), name, isFolder, items: [] }
    setTree((prev) => insertNode(prev, folderId, newNode))
  }

  return <Folder node={tree} onInsert={handleInsert} />
}

export default FileExplorer
