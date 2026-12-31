import { Link, useParams } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import FullCode from '../components/FullCode'
import Pattern from '../components/Pattern'
import { colorAt } from '../questions/colors'
import questions from '../questions'

const sectionTitle = 'mb-6 text-3xl font-bold sm:text-4xl'

function QuestionPage() {
  const { slug } = useParams()
  const index = questions.findIndex((question) => question.slug === slug)

  if (index === -1) {
    return (
      <div className="space-y-4 py-16">
        <title>Question not found</title>
        <h1 className="text-4xl font-bold">Question not found</h1>
        <Link to="/" className="underline">See all questions</Link>
      </div>
    )
  }

  const { title, intro, requirements, approach, files, Demo, wideDemo } = questions[index]
  const previous = questions[index - 1]
  const next = questions[index + 1]
  const chunks = files.flatMap((file) =>
    file.chunks.map((chunk) => ({ ...chunk, file: file.name }))
  )

  return (
    <article key={slug} className="space-y-18 pt-8">
      <title>{`${title} | React Interview Questions`}</title>

      <section className={`grid items-center gap-10 ${wideDemo ? '' : 'lg:grid-cols-[3fr_2fr]'}`}>
        <div className="max-w-2xl space-y-5">
          <h1 className="text-5xl leading-none font-bold sm:text-7xl">{title}</h1>
          <p className="text-lg text-ink-soft">{intro}</p>
          <h2 className="text-xl font-semibold">What it should do</h2>
          <ul className="list-disc space-y-2 pl-5 text-ink-soft">
            {requirements.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div className={`min-w-0 rounded-[2rem] p-5 sm:p-8 ${wideDemo ? 'bg-paper' : 'bg-haze'}`}>
          <Demo />
        </div>
      </section>

      <section>
        <h2 className={sectionTitle}>The approach</h2>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((step, i) => (
            <li key={step.title} className={`flex flex-col gap-3 rounded-3xl p-6 ${colorAt(i)}`}>
              <Pattern rows={step.pattern} />
              <h3 className="text-xl font-semibold">{i + 1}. {step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className={sectionTitle}>Full code</h2>
        <FullCode files={files} />
      </section>

      <section>
        <h2 className={sectionTitle}>Chunk by chunk</h2>
        <div className="space-y-5">
          {chunks.map((chunk, i) => (
            <div
              key={chunk.title}
              className={`grid gap-5 rounded-3xl p-5 sm:p-7 lg:grid-cols-[1fr_2fr] lg:gap-8 ${colorAt(i)}`}
            >
              <div className="self-start lg:sticky lg:top-6">
                <h3 className="mb-2 text-2xl font-semibold">{chunk.title}</h3>
                <p>{chunk.text}</p>
                {files.length > 1 && (
                  <p className="mt-3 font-mono text-[13px] break-words">{chunk.file}</p>
                )}
              </div>
              <CodeBlock
                code={chunk.code}
                label={`Code: ${chunk.title}`}
                className="min-w-0 rounded-2xl bg-white"
              />
            </div>
          ))}
        </div>
      </section>

      <nav aria-label="More questions" className="flex flex-wrap justify-between gap-4 text-lg font-bold">
        {previous ? <Link to={`/${previous.slug}`} className="py-2 underline hover:no-underline">Previous: {previous.title}</Link> : <span />}
        {next && <Link to={`/${next.slug}`} className="py-2 underline hover:no-underline">Next: {next.title}</Link>}
      </nav>
    </article>
  )
}

export default QuestionPage
