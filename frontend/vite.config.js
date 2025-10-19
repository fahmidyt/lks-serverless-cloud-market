import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Load env for Amplify deployment
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
})