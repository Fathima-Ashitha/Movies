import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
 server: {
    host: true, // allow network access
    port: 5173, // or your dev port
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      'cf20b4980a01.ngrok-free.app', // your Ngrok URL
    ],
  },
});