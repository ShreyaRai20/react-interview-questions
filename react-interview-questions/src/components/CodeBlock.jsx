const TOKENS =
  /(\/\/[^\n]*)|('[^'\n]*'|"[^"\n]*"|`[^`]*`)|\b(import|from|export|default|function|const|let|if|return|null|true|false)\b/g

function highlight(code) {
  const parts = []
  let position = 0

  for (const match of code.matchAll(TOKENS)) {
    const [text, comment, string] = match
    const color = comment
      ? 'text-[#686178]'
      : string
        ? 'text-[#0b6b57]'
        : 'text-[#a3195b]'

    parts.push(code.slice(position, match.index))
    parts.push(<span key={match.index} className={color}>{text}</span>)
    position = match.index + text.length
  }

  parts.push(code.slice(position))
  return parts
}

function CodeBlock({ code, label, className = '' }) {
  return (
    <pre
      tabIndex={0}
      aria-label={label}
      className={`overflow-auto p-5 font-mono text-[13px] leading-relaxed ${className}`}
    >
      {highlight(code)}
    </pre>
  )
}

export default CodeBlock
