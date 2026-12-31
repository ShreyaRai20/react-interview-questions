// #chunk
function insertNode(tree, folderId, newNode) {
  if (tree.id === folderId) {
    return { ...tree, items: [newNode, ...tree.items] }
  }

  return {
    ...tree,
    items: tree.items.map((child) => insertNode(child, folderId, newNode)),
  }
}

export default insertNode
