import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/seal-generator/' // 替换为你的 GitHub 仓库名
});