import type { NextApiRequest, NextApiResponse } from 'next'
import axios from 'axios'

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'
const useMockApi =
  (process.env.NEXT_PUBLIC_USE_MOCK_DATA ?? process.env.USE_MOCK_DATA ?? '').toLowerCase() === 'true'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (useMockApi) {
    res.status(200).json({
      user: {
        id: 'demo-user',
        name: 'Demo User',
        email: 'demo@example.com',
        role: 'guest',
      },
    })
    return
  }

  try {
    const resp = await axios.get(`${BACKEND}/api/v1/auth/me`, {
      headers: { Cookie: req.headers.cookie || '' },
      withCredentials: true,
    })
    res.status(resp.status).json(resp.data)
  } catch (err: any) {
    const status = err?.response?.status || 500
    const data = err?.response?.data || { error: 'backend error' }
    res.status(status).json(data)
  }
}
