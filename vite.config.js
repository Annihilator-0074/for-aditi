import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project sites use the repository name as their base path.
// GitHub Actions sets GITHUB_REPOSITORY automatically during deployment.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS
    ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
    : '/',
})
