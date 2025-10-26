import axios from 'axios'

const BACKEND_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'

export const api = axios.create({ baseURL: BACKEND_BASE });

export default api;
