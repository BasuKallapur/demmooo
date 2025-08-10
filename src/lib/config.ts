export const siteConfig = {
  title: 'Portfolio',
  description: 'Personal portfolio and projects',
}

export function getGithubUrl(username: string): string {
  return `https://github.com/${username}`
}
