export default {
	ci: {
		collect: {
			staticDistDir: "./dist",
			url: ["/"],
			numberOfRuns: 3,
		},
		upload: {
			target: "lhci",
			serverBaseUrl: "https://lhci-server.tkymhrt.dpdns.org",
			token: process.env.LHCI_TOKEN,
		},
	},
};
