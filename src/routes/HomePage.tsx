import { Link } from 'react-router-dom'
import SocialLinks from '@/components/SocialLinks'

export default function HomePage() {
  return (
    <main className="space-y-8">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold">Hi, I’m Your Name</h1>
        <p className="text-gray-600 max-w-2xl">I build web apps and tools. Here are some of my featured projects.</p>
        <div className="flex items-center gap-6">
          <Link className="underline text-blue-600" to="/projects">See all projects →</Link>
          <SocialLinks />
        </div>
      </section>
    </main>
  )
}
