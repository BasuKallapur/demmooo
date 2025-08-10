import { Outlet, NavLink } from 'react-router-dom'

export default function RootLayout() {
  return (
    <div className="container py-8">
      <header className="flex items-center justify-between mb-10">
        <NavLink to="/" className="text-xl font-bold text-gray-900 dark:text-white">Portfolio</NavLink>
        <nav className="flex gap-6 text-sm">
          <NavLink to="/" className={({ isActive }) => isActive ? 'text-blue-600 underline' : 'hover:underline'}>Home</NavLink>
          <NavLink to="/projects" className={({ isActive }) => isActive ? 'text-blue-600 underline' : 'hover:underline'}>Projects</NavLink>
        </nav>
      </header>
      <Outlet />
      <footer className="mt-16 border-t pt-6 text-sm text-gray-500 flex items-center justify-between">
        <p>© {new Date().getFullYear()} Your Name</p>
        <a href={`https://github.com/${import.meta.env.VITE_GITHUB_USERNAME ?? ''}`} target="_blank" rel="noreferrer" className="hover:text-gray-700 underline">
          GitHub
        </a>
      </footer>
    </div>
  )
}
