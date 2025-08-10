export type Repo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  pushed_at: string;
  topics?: string[];
};

const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME as string | undefined
const GITHUB_TOKEN = import.meta.env.VITE_GITHUB_TOKEN as string | undefined // optional

async function fetchFromGitHub<T>(path: string): Promise<T> {
  if (!GITHUB_USERNAME) {
    throw new Error('Missing VITE_GITHUB_USERNAME environment variable. Create .env and set it.')
  }

  const headers: Record<string, string> = {
    'Accept': 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  }
  if (GITHUB_TOKEN) headers['Authorization'] = `Bearer ${GITHUB_TOKEN}`

  const response = await fetch(`https://api.github.com${path}`, { headers })
  if (!response.ok) {
    const text = await response.text()
    throw new Error(`GitHub API error ${response.status}: ${text}`)
  }
  return response.json()
}

export async function getAllRepos(): Promise<Repo[]> {
  const repos: Repo[] = await fetchFromGitHub<Repo[]>(`/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`)
  return repos.filter((r) => !r.name.startsWith('.'))
}

export async function getFeaturedRepos(): Promise<Repo[]> {
  const repos = await getAllRepos()
  const featured = repos.filter((r) => (r.topics || []).includes('portfolio'))
  if (featured.length > 0) return featured
  return repos.sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 8)
}
