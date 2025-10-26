"use client"
import { signIn, signOut, useSession } from 'next-auth/react'

const useMockAuth =
  (process.env.NEXT_PUBLIC_USE_MOCK_DATA ?? process.env.USE_MOCK_DATA ?? '').toLowerCase() === 'true'

export default function AuthHeader() {
  const { data: session, status } = useSession()

  if (useMockAuth) {
    return (
      <div className="flex items-center gap-3 rounded-full border border-slate-800/70 bg-slate-900/70 px-4 py-2 text-xs text-slate-200">
        <span className="font-semibold text-white">Demo User</span>
        <span className="hidden sm:inline text-slate-400">Mock auth enabled</span>
      </div>
    )
  }

  if (status === 'loading') {
    return (
      <div className="h-9 w-32 animate-pulse rounded-full bg-slate-800/60" aria-label="Checking session" />
    )
  }

  if (session?.user) {
    const displayName = session.user.name ?? session.user.email ?? 'Signed in user'
    return (
      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-white">{displayName}</p>
          {session.user.email && (
            <p className="text-xs text-slate-400">{session.user.email}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: '/' })}
          className="rounded-md border border-slate-700 px-3 py-1.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
        >
          Sign out
        </button>
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => signIn('google')}
      className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-300"
    >
      Sign in with Google
    </button>
  )
}
