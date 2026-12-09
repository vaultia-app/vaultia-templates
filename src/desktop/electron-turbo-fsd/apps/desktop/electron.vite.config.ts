import { defineConfig } from 'electron-vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import { resolve } from 'node:path';
export default defineConfig({ main: {}, preload: {}, renderer: { plugins: [{ name: 'dev-csp', apply: 'serve', transformIndexHtml: (html: string) => html.replace("script-src 'self'", "script-src 'self' 'unsafe-inline'").replace("connect-src 'self'", "connect-src 'self' ws://localhost:* ws://127.0.0.1:*") }, react(), tailwind()], resolve: { alias: { '@': resolve('src/renderer/src'), '@shared': resolve('src/shared') } } } });
