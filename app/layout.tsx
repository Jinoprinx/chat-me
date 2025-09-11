// app/layout.tsx
import './globals.css'
import { Poppins } from 'next/font/google'

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '600', '800'] })

export const metadata = {
  title: 'Chat-PTI',
  description: 'Your PTI assistant for students, lecturers, and visitors',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="forest">
      <body className={`${poppins.className} bg-base-100 text-base-content`}>
        {children}
      </body>
    </html>
  )
}