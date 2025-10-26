"use client"

import { signIn, useSession } from 'next-auth/react'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

type ProtectedRouteProps = {
  children: React.ReactNode
  fallback?: React.ReactNode
}

/**
 * Client-side session gate. Redirects unauthenticated users to Google sign-in
 * while showing an inline skeleton for loading states.
 */
export default function ProtectedRoute({ children, fallback }: ProtectedRouteProps) {
  const { status } = useSession()
  const pathname = usePathname()

  useEffect(() => {
    if (status === 'unauthenticated') {
      const target = typeof window !== 'undefined' ? window.location.href : pathname || '/'
      void signIn('google', { callbackUrl: target })
    }
  }, [pathname, status])

  if (status === 'loading') {
    return (
      fallback ?? (
        <div className="h-32 w-full animate-pulse rounded-2xl border border-slate-800 bg-slate-900/60" />
      )
    )
  }

  if (status !== 'authenticated') {
    return null
  }

  return <>{children}</>
}
