export default function SocialLinks() {
  const username = import.meta.env.VITE_GITHUB_USERNAME as string | undefined
  if (!username) return null
  return (
    <div className="flex gap-4 text-sm">
      <a href={`https://github.com/${username}`} target="_blank" rel="noreferrer" className="underline">GitHub</a>
    </div>
  )
}
