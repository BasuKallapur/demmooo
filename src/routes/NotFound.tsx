import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <Link to="/" className="underline">Go home</Link>
    </main>
  )
}
