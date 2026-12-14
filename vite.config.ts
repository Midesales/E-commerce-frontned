import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const backendUrl = env.BACKEND_URL

  if (!backendUrl) {
    throw new Error('BACKEND_URL must be set in the frontend environment.')
  }

  return {
    define: {
      'import.meta.env.BACKEND_URL': JSON.stringify(backendUrl),
    },
    plugins: [
      react(),
      tailwindcss(),
    ],
  }
})
