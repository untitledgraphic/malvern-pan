import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	experimental: {
		agentFeedback: true,
	},
	cacheComponents: true,
	partialPrefetching: true,
	reactCompiler: true,
	images: {
		remotePatterns: [new URL("https://dam.malvernpanalytical.com/**")],
	},
};

export default nextConfig;
