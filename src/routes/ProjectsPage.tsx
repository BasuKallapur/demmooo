import { useEffect, useState } from 'react'
import { getFeaturedRepos, type Repo } from '@/lib/github'

export default function ProjectsPage() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getFeaturedRepos()
      .then(setRepos)
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading projects…</p>
  if (error) return <p className="text-red-600">{error}</p>

  return (
    <main className="space-y-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      <ul className="grid gap-4 sm:grid-cols-2">
        {repos.map((repo) => (
          <li key={repo.id} className="rounded border p-4">
            <a href={repo.html_url} target="_blank" rel="noreferrer" className="font-medium underline">
              {repo.full_name}
            </a>
            <p className="text-sm mt-2">{repo.description}</p>
            <div className="text-xs mt-3 flex gap-4 text-gray-500">
              <span>⭐ {repo.stargazers_count}</span>
              <span>Updated {new Date(repo.pushed_at).toLocaleDateString()}</span>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
