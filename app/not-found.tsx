import Link from 'next/link'
export default function NotFound() {
  return (
    <div className="wrap page">
      <div className="intro">
        <h1>Page not found</h1>
        <p className="lead">Try starting from the portfolio or searching my work.</p>
      </div>
      <div className="hero-buttons">
        <Link href="/" className="btn primary">
          Home
        </Link>{' '}
        <Link className="btn" href="/ask">
          Search the FAQ
        </Link>
      </div>
    </div>
  )
}
