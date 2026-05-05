import path from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
	root: ".",
	base: "./",
	build: {
		outDir: "../ar-viewer/compile-mind",
		emptyOutDir: true,
		rollupOptions: {
			input: path.resolve(__dirname, "index.html"),
		},
	},
	worker: {
		format: "es",
	},
});
