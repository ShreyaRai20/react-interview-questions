import { parseSolution } from '../parseSolution'
import Demo from './FileExplorer'
import explorerSource from './FileExplorer.jsx?raw'
import folderSource from './Folder.jsx?raw'
import insertNodeSource from './insertNode.js?raw'

export default {
  slug: 'file-explorer',
  title: 'File Explorer',
  summary: 'Open nested folders and add new files inside them.',
  pattern: '#   / .. / #  /  ..',
  intro:
    'Build a file explorer like the one in a code editor. Folders can hold files and other folders, to any depth, and people can add new items inside any folder.',
  requirements: [
    'Clicking a folder opens or closes it.',
    'Folders can be nested to any depth.',
    'Every folder has buttons to add a folder or a file.',
    'Enter saves the new name. Escape or clicking away cancels.',
  ],
  approach: [
    { pattern: '#  / . /  .', title: 'See it as a tree', text: 'Every item has an id, a name and a list of items. A folder’s items can be folders too.' },
    { pattern: '#  / # /  #', title: 'Use recursion', text: 'A Folder component draws itself, then draws another Folder for each item inside.' },
    { pattern: '.. /.#./ ..', title: 'Keep local state local', text: 'Each folder remembers whether it is open. Only the tree lives in the parent.' },
    { pattern: '#../#.#/#..', title: 'Insert with a copy', text: 'Walk the tree to find the folder by id, and return new objects instead of changing the old ones.' },
  ],
  Demo,
  files: [
    parseSolution('FileExplorer.jsx', explorerSource, [
      ['Hold the tree in one place', 'The parent owns the whole tree. When a folder asks for a new item, it creates the item and saves the updated tree. The starting tree is a nested object with id, name, isFolder and items.'],
    ]),
    parseSolution('Folder.jsx', folderSource, [
      ['Start with the simple case', 'Each folder has its own open state and remembers whether it is adding something. A file has no children, so it returns early. This is also where the recursion stops.'],
      ['Add a new item', 'Adding opens the folder first, so the input is visible. Enter sends the name to the parent, and empty names are ignored.'],
      ['Draw the folder and its children', 'At the bottom, Folder renders itself for every child. That one line is what makes any depth work.'],
    ]),
    parseSolution('insertNode.js', insertNodeSource, [
      ['Insert into the tree', 'If this is the right folder, return a copy with the new item first. If not, do the same check for every child. The old tree is never changed, so React sees the update.'],
    ]),
  ],
}
