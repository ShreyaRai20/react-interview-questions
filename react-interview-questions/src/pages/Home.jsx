import { Link } from 'react-router-dom'
import Pattern from '../components/Pattern'
import { colorAt } from '../questions/colors'
import questions from '../questions'

function Home() {
  return (
    <>
      <title>React Interview Questions</title>
      <section className="max-w-3xl space-y-5 pt-10 pb-14">
        <h1 className="text-5xl leading-none font-bold sm:text-7xl">
          Learn React by building small things
        </h1>
        <p className="text-lg text-ink-soft sm:text-xl">
          {questions.length} common interview questions. Try the demo, understand
          the approach, then read the code one chunk at a time.
        </p>
      </section>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {questions.map((question, i) => (
          <li key={question.slug}>
            <Link
              to={`/${question.slug}`}
              className={`flex h-full flex-col gap-4 rounded-[2rem] p-7 motion-safe:transition-transform motion-safe:hover:-translate-y-1 ${colorAt(i)}`}
            >
              <Pattern rows={question.pattern} className="h-24" />
              <h2 className="text-2xl font-semibold">{question.title}</h2>
              <p>{question.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Home
