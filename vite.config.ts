import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { aiReplyPlugin } from './server/aiReply.js'

export default defineConfig({
  plugins: [react(), tailwindcss(), aiReplyPlugin()],
})
