/// <reference types="node" />
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
	base: '/build/',
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url))
		}
	},
	server: {
		host: 'localhost',
		port: 5173,
		strictPort: true
	},
	build: {
		manifest: 'manifest.json',
		outDir: '../wwwroot/build',
		emptyOutDir: true,
		assetsDir: 'assets',
		rollupOptions: {
			input: {
				app: fileURLToPath(new URL('./src/main.ts', import.meta.url))
			}
		}
	}
});
