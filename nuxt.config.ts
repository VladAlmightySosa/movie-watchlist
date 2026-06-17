import fs from 'fs'
import path from 'path'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['nuxt-auth-utils'],
  runtimeConfig: {
    githubClientSecret: process.env.GITHUB_CLIENT_SECRET,
    tmdbApiKey: process.env.TMDB_API_KEY,
    session: {
      password: process.env.NUXT_SESSION_PASSWORD || ''
    },
    public: {
      githubClientId: process.env.GITHUB_CLIENT_ID,
      githubRedirectUrl: process.env.GITHUB_REDIRECT_URL
    }
  },
  app: {
    head: {
      link: [
        {
          rel: 'stylesheet',
          href: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css',
          crossorigin: 'anonymous'
        },
        {
          rel: 'stylesheet',
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css'
        }
      ],
      script: [
        {
          src: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js',
          crossorigin: 'anonymous'
        }
      ],
      meta: [
        { name: 'description', content: 'Track your favorite movies' }
      ],
      htmlAttrs: { lang: 'en' },
      bodyAttrs: { 'data-bs-theme': 'dark' }
    }
  },
  devServer: {
    https: true
  },
  vite: {
    server: {
      https: {
        key: fs.readFileSync(path.resolve('./certs/localhost+2-key.pem')),
        cert: fs.readFileSync(path.resolve('./certs/localhost+2.pem'))
      }
    }
  },
  nitro: {
    esbuild: {
      options: {
        tsconfigRaw: {
          compilerOptions: {
            experimentalDecorators: true,
            emitDecoratorMetadata: true
          }
        }
      }
    }
  }
})
