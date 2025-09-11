// app/page.tsx
import Hero from '../components/Hero'
import Chat from '../components/Chat'

export default function Page() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4">
        <Hero />
        <Chat />
      </div>
      <footer className="mt-16 border-t border-base-300">
        <div className="container  mx-auto px-4 py-6 text-sm text-base-400">
          © {new Date().getFullYear()} chat-pti
        </div>
      </footer>
    </main>
  )
}