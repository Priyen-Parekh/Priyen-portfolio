import Link from 'next/link'
export default function Mark() {
  return (
    <Link className="mark" aria-label="Priyen Parekh home" href="/">
      <svg viewBox="0 0 56 40" fill="none" width="53" height="40" aria-hidden="true">
        <path
          d="M1 37 9 3h16c7 0 11.5 5 9.6 12.3C33 22 27.6 26.5 20 26.5h-4.5l1.9-7.6H21c3 0 5.1-1.6 5.7-4.3.5-2.1-.6-3.9-3.1-3.9h-8.4L9 37Z"
          fill="currentColor"
        />
        <path
          d="M21 37l1.9-8.2c7.5-1 12.5-6.3 14-13.3.4-1.5.6-3.2.4-4.8h6.1c2.5 0 3.6 1.8 3.1 3.9-.6 2.7-2.7 4.3-5.7 4.3h-3.3a19 19 0 0 1-5.5 7.6h7.8c7.6 0 13-4.5 14.6-11.2C56.3 8 51.8 3 44.8 3H33a13 13 0 0 1 4.3 7.7L29 37Z"
          fill="var(--blue)"
        />
      </svg>
    </Link>
  )
}
