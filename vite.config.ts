import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ["f920-2804-23b0-811a-4857-9d9f-c734-e8b9-588c.ngrok-free.app"]
  }
})
