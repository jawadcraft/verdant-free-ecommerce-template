import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Deployed at the root of verdant.jawadiftikhar.com.
// For a GitHub Pages project path without a custom domain, set VITE_BASE_PATH=/<repo>/.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH ?? '/',
})
