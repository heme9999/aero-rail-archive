import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // 档案数据体积大但有意如此，与框架、界面代码分开缓存
    chunkSizeWarningLimit: 750,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'vendor', test: /node_modules/ },
            { name: 'data', test: /src[\\/]data/ },
          ],
        },
      },
    },
  },
})