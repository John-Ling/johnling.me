import localFont from "next/font/local";

export const mono = localFont({
	src: [
		{
			path: "../public/fonts/LibertinusMono-Regular.ttf",
			weight: "400",
			style: "normal",
		},
	],
	variable: "--font-mono",
	fallback: ["monospace"],
});

export const serif = localFont({
	src: [
		{
			path: "../public/fonts/Tinos-Regular.ttf",
			weight: "400",
			style: "normal",
		},
		{
			path: "../public/fonts/Tinos-Bold.ttf",
			weight: "700",
			style: "bold",
		},
	],
	variable: "--font-serif",
});
