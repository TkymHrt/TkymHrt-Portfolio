import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { build, defineConfig, type Plugin } from "vite-plus";

const local = (path: string) => resolve(import.meta.dirname, path);
const alias = { "@": local("src") };
const define = { "import.meta.env.VERCEL": JSON.stringify(process.env.VERCEL === "1") };
const ignorePatterns = [".agents/**", ".ssg/**", "dist/**", ".cloudflare/**", ".lighthouseci/**"];

// Render the same component tree into the finished Vite HTML, outside the public assets.
function prerender(): Plugin {
	return {
		name: "portfolio-prerender",
		apply: "build",
		async transformIndexHtml(template) {
			const placeholder = '<div id="root"></div>';
			if (!template.includes(placeholder)) throw new Error("Missing empty React root in index.html");
			await build({
				configFile: false,
				publicDir: false,
				resolve: { alias },
				define,
				build: { ssr: "src/entry-server.tsx", outDir: ".ssg" },
			});
			const { render } = await import(pathToFileURL(local(".ssg/entry-server.js")).href);
			return template.replace(placeholder, () => `<div id="root">${render()}</div>`);
		},
	};
}

export default defineConfig({
	plugins: [react(), tailwindcss(), prerender()],
	appType: "mpa",
	server: { port: 3000 },
	preview: { port: 3000 },
	resolve: { alias },
	define,
	build: { reportCompressedSize: false },
	fmt: {
		useTabs: true,
		tabWidth: 2,
		printWidth: 120,
		sortImports: true,
		sortTailwindcss: { stylesheet: "./src/styles.css" },
		ignorePatterns: ["bun.lock", ...ignorePatterns],
	},
	lint: {
		plugins: ["typescript", "unicorn", "oxc", "react", "jsx-a11y"],
		categories: { correctness: "error", suspicious: "warn" },
		rules: {
			"react/rules-of-hooks": "error",
			"react/exhaustive-deps": "error",
			"jsx-a11y/alt-text": "error",
			"jsx-a11y/anchor-is-valid": "error",
			"jsx-a11y/heading-has-content": "error",
			"jsx-a11y/html-has-lang": "error",
			"jsx-a11y/label-has-associated-control": "error",
			"react/react-in-jsx-scope": "off",
		},
		options: { typeAware: true, typeCheck: true },
		ignorePatterns,
	},
});
