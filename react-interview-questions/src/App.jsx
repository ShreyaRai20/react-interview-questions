import { Link, Outlet, ScrollRestoration } from 'react-router-dom'

function App() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-x-6 py-6">
        <Link to="/" className="py-2 font-bold">React Interview Questions</Link>
        <Link to="/" className="py-2 underline hover:no-underline">All questions</Link>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="mt-20 flex flex-wrap items-center justify-between gap-x-6 border-t border-haze pt-6">
        <p>Created by <span className="font-bold">Shreya Rai</span></p>
        <div className="flex gap-6">
          <a
            href="https://www.linkedin.com/in/shreyarai20"
            target="_blank"
            rel="noreferrer"
            className="py-2 underline hover:no-underline"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/its.shreyarai/"
            target="_blank"
            rel="noreferrer"
            className="py-2 underline hover:no-underline"
          >
            Instagram
          </a>
        </div>
      </footer>
      <ScrollRestoration />
    </div>
  )
}

export default App
