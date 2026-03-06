import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: '@components', replacement: path.resolve(__dirname, './src/components') },
      { find: '@pages',      replacement: path.resolve(__dirname, './src/pages') },
      { find: '@hooks',      replacement: path.resolve(__dirname, './src/hooks') },
      { find: '@stores',     replacement: path.resolve(__dirname, './src/stores') },
      { find: '@services',   replacement: path.resolve(__dirname, './src/services') },
      { find: '@lib',        replacement: path.resolve(__dirname, './src/lib') },
      { find: '@config',     replacement: path.resolve(__dirname, './src/config') },
      { find: '@assets',     replacement: path.resolve(__dirname, './src/assets') },
      { find: '@styles',     replacement: path.resolve(__dirname, './src/styles') },
      { find: '@i18n',       replacement: path.resolve(__dirname, './src/i18n') },
      { find: '@contexts',   replacement: path.resolve(__dirname, './src/contexts') },
      { find: '@',           replacement: path.resolve(__dirname, './src') },
    ],
  },
  server: {
    port: 5173,
    open: true,
  },
})