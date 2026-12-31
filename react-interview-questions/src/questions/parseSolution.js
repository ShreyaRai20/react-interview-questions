// Solution files are split into parts by "// #chunk" lines, so the code shown
// on the page is always the code that runs in the demo.
const MARKER = /^[ \t]*\/\/ #chunk[ \t]*\n/gm

const trimLines = (code) => code.replace(/^\n+|\s+$/g, '')

const removeIndent = (code) => {
  const indents = code
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => line.match(/^ */)[0].length)
  const indent = Math.min(...indents)
  return code.split('\n').map((line) => line.slice(indent)).join('\n')
}

// notes: one [title, text] pair for each chunk in the file
export function parseSolution(name, source, notes) {
  const chunks = source.split(MARKER).map(trimLines).filter(Boolean)

  if (chunks.length !== notes.length) {
    throw new Error(`${name} has ${chunks.length} chunks but ${notes.length} notes`)
  }

  return {
    name,
    code: trimLines(source.replace(MARKER, '')),
    chunks: chunks.map((code, i) => ({
      title: notes[i][0],
      text: notes[i][1],
      code: removeIndent(code),
    })),
  }
}
