import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const root = process.cwd()
  const isLib = mode === 'lib'

  return {
    plugins: [react()],
    test: {
      environment: 'jsdom',
      setupFiles: './src/test/setup.ts',
    },
    build: isLib
      ? {
          lib: {
            entry: resolve(root, 'src/index.ts'),
            name: 'UiKit',
            formats: ['es', 'cjs'],
            fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
          },
          rollupOptions: {
            external: ['react', 'react-dom'],
          },
        }
      : {
          rollupOptions: {
            input: resolve(root, 'index.html'),
          },
        },
  }
})
