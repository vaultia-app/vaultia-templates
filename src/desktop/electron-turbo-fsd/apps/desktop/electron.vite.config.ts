import { defineConfig } from 'electron-vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import { resolve } from 'node:path';
export default defineConfig({ main: {}, preload: {}, renderer: { plugins: [react(), tailwind()], resolve: { alias: { '@': resolve('src/renderer/src'), '@shared': resolve('src/shared') } } } });
