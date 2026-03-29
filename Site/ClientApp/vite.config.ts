import { fileURLToPath } from 'node:url';
import { dirname, resolve, basename } from 'node:path';
import { globSync } from 'node:fs';
import { defineConfig } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const viewEntries = Object.fromEntries(
	globSync('src/scripts/views/*/page.ts', { cwd: __dirname }).map(file => {
		return [
			basename(dirname(file)), resolve(__dirname, file)
		];
	})
);

export default defineConfig({
	base: '/build/',
	resolve: {
		alias: {
			'@': resolve(__dirname, 'src')
		}
	},
	server: {
		host: 'localhost',
		port: 5173,
		strictPort: true
	},
	publicDir: resolve(__dirname, '../wwwroot'),
	build: {
		manifest: 'manifest.json',
		outDir: resolve(__dirname, '../wwwroot/build'),
		emptyOutDir: true,
		assetsDir: 'assets',
		rolldownOptions: {
			input: {
				main: resolve(__dirname, 'src/scripts/main.ts'),
				...viewEntries
			}
		}
	}
});
