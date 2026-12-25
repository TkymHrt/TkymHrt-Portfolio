// Workers Builds serves the static export without a Next.js image server.
/** @type {import('next').NextConfig} */
const nextConfig =
	process.env.WORKERS_CI === "1"
		? {
				output: "export",
				images: { unoptimized: true },
			}
		: {};

export default nextConfig;
