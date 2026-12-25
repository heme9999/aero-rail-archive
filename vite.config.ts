import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // 档案数据体积大但有意如此，与框架、界面代码分开缓存
    chunkSizeWarningLimit: 750,
    rolldownOptions: {
      // N 比例模型专页是独立入口，Cloudflare Pages 以 /n-scale 提供
      input: ['index.html', 'n-scale.html'],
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