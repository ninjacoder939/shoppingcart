import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { all } from 'axios'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['@emotion/react', '@emotion/styled', '@mui/material/Tooltip', '@mui/material'], // add more MUI packages if needed
  },
  server: {
    host: true,
    //allowedHosts: ['brake-champions-yet-mod.trycloudflare.com', '*' ]  // 👈 allow Cloudflare tunnel
    allowedHosts: ['*']  // 👈 allow all hosts (for development only, not recommended for production )
  }
})