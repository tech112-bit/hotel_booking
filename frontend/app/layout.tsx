import Link from 'next/link'
import '../styles/globals.css'
import Providers from '../lib/queryClient'
import ClientSessionProvider from './providers/ClientSessionProvider'
import AuthHeader from './components/AuthHeader'

export const metadata = {
  title: 'Hotel Booking',
  description: 'Online Hotel Booking Service',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 antialiased">
        <Providers>
          <ClientSessionProvider>
            <div className="flex min-h-screen flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
              <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur">
                <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
                  <div className="flex items-center gap-6">
                    <Link
                      href="/"
                      className="text-lg font-semibold tracking-tight text-white transition hover:text-indigo-300"
                    >
                      Online Hotel Booking
                    </Link>
                    <nav className="hidden items-center gap-5 text-sm font-medium text-slate-300 sm:flex">
                      <Link href="/" className="transition hover:text-white">
                        Home
                      </Link>
                      <Link href="/hotels" className="transition hover:text-white">
                        Hotels
                      </Link>
                    </nav>
                  </div>
                  <AuthHeader />
                </div>
              </header>
              <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
                {children}
              </main>
              <footer className="border-t border-slate-800 bg-slate-950/50 py-6">
                <div className="mx-auto w-full max-w-6xl px-6 text-sm text-slate-500">
                  &copy; {new Date().getFullYear()} Online Hotel Booking Service. All rights reserved.
                </div>
              </footer>
            </div>
          </ClientSessionProvider>
        </Providers>
      </body>
    </html>
  )
}
