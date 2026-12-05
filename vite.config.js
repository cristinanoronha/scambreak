import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

function attachVercelStyleHelpers(res) {
  res.status = (code) => {
    res.statusCode = code
    return res
  }
  res.json = (payload) => {
    if (!res.headersSent) {
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
    }
    res.end(JSON.stringify(payload))
    return res
  }
  return res
}

function localApiDevPlugin() {
  return {
    name: 'scambreak-local-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), 'GEMINI_')
      if (env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY) {
        process.env.GEMINI_API_KEY = env.GEMINI_API_KEY
      }

      server.middlewares.use('/api/health', async (req, res, next) => {
        try {
          const { default: handler } = await import('./api/health.js')
          await handler(req, attachVercelStyleHelpers(res))
        } catch (err) {
          next(err)
        }
      })

      server.middlewares.use('/api/analyze', async (req, res, next) => {
        try {
          const { default: handler } = await import('./api/analyze.js')
          await handler(req, attachVercelStyleHelpers(res))
        } catch (err) {
          next(err)
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), localApiDevPlugin()],
})
