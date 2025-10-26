import type { NextApiRequest, NextApiResponse } from 'next'
import api from '../../lib/api'

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  try {
    const r = await api.get('/health');
    res.status(r.status).json(r.data);
  } catch (e: any) {
    res.status(502).json({ error: 'backend_unreachable' });
  }
}
