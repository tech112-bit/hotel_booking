import type { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import axios from 'axios'

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
      authorization: { params: { scope: 'openid email profile' } },
    }),
  ],
  callbacks: {
    // After sign in with Google (OAuth on NextAuth side), exchange the id_token with backend
    async signIn({ account }) {
      try {
        const idToken = account?.id_token as string | undefined
        if (!idToken) return false
        await axios.post(`${BACKEND}/api/v1/auth/google`, { id_token: idToken }, { withCredentials: true })
        return true
      } catch (err) {
        console.error('Error exchanging id_token with backend', err)
        return false
      }
    },
    async session({ session }) {
      return session
    },
  },
  cookies: {
    sessionToken: {
      name: `next-auth.session-token`,
      options: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
      },
    },
  },
}
