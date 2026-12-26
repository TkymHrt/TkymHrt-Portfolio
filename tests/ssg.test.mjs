import assert from "node:assert/strict";
import { test } from "node:test";

import puppeteer from "puppeteer-core";
import { preview } from "vite-plus";

await test("production portfolio", async (t) => {
	const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
	t.after(() => server.close());
	const url = server.resolvedUrls.local[0];
	const browser = await puppeteer.launch(
		process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" },
	);
	t.after(() => browser.close());

	for (const width of [390, 1440]) {
		let staticContent;
		for (const javascript of [false, true]) {
			await t.test(`${width}px, JavaScript ${javascript ? "enabled" : "disabled"}`, async (context) => {
				const page = await browser.newPage();
				context.after(() => page.close());
				const errors = [];
				page.on("pageerror", (error) => errors.push(error.message));
				page.on("console", (message) => {
					if (message.type() === "error") errors.push(message.text());
				});
				page.on("response", (response) => {
					if (response.status() >= 400) errors.push(response.url());
				});
				await page.setViewport({ width, height: 844 });
				await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
				await page.setJavaScriptEnabled(javascript);
				await page.goto(url);

				const content = await page.evaluate(async () => {
					for (const image of document.images) image.loading = "eager";
					await Promise.all([...document.images].map((image) => image.decode()));
					await document.fonts.ready;
					return {
						heading: document.querySelector("h1")?.textContent,
						text: document.querySelector("main")?.innerText,
						projects: document.querySelectorAll("#Products article").length,
						links: [...document.links].map((link) => link.href),
						missingTargets: [...document.links]
							.filter((a) => a.hash && !document.getElementById(a.hash.slice(1)))
							.map((a) => a.hash),
						overflow: document.documentElement.scrollWidth - innerWidth,
					};
				});
				assert.match(content.heading, /Takayama/);
				assert.ok(content.projects > 0);
				assert.deepEqual(content.missingTargets, []);
				assert.equal(content.overflow, 0);
				if (javascript) assert.deepEqual(content, staticContent);
				else staticContent = content;

				await page.click('nav a[href="#Contact"]');
				await page.waitForFunction(
					() =>
						location.hash === "#Contact" &&
						document.getElementById("Contact").getBoundingClientRect().top < innerHeight,
				);
				if (javascript) {
					await page.waitForFunction(
						() => document.getElementById("scroll-progress").getBoundingClientRect().width >= innerWidth * 0.98,
					);
				}
				assert.deepEqual(errors, []);
			});
		}
	}
});
