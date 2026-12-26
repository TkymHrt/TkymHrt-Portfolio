import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "tkymhrt-portfolio",
		compatibilityDate: "2026-12-17",
		assets: { notFoundHandling: "404-page" },
	},
});
