import localFont from "next/font/local";

export const monoAscii = localFont({
	src: [
		{
			path: "../public/fonts/LibertinusMono-Regular.ttf",
			weight: "400",
			style: "normal",
		},
	],
	variable: "--font-mono-ascii",
	fallback: ["monospace"],
});

export const mono = localFont({
	src: [
		{
			path: "../public/fonts/meslolgs_nf_regular.woff2",
			weight: "400",
			style: "normal",
		},
		{
			path: "../public/fonts/meslolgs_nf_bold.woff2",
			weight: "700",
			style: "bold",
		},
		{
			path: "../public/fonts/meslolgs_nf_italic.woff2",
			weight: "400",
			style: "italic",
		},
		{
			path: "../public/fonts/meslolgs_nf_bold_italic.woff2",
			weight: "700",
			style: "italic",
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

export const header = localFont({
	src: [
		{
			path: "../public/fonts/TimesNewRoman-Bold.ttf",
			weight: "700",
			style: "bold",
		},
	],
	variable: "--font-header",
});

export const sansSerif = localFont({
	src: [
		{
			path: "../public/fonts/FiraSans-Regular.woff2",
			weight: "400",
			style: "normal",
		},
		{
			path: "../public/fonts/FiraSans-Bold.woff2",
			weight: "700",
			style: "normal",
		},
		{
			path: "../public/fonts/FiraSans-BoldItalic.woff2",
			weight: "700",
			style: "italic",
		},
		{
			path: "../public/fonts/FiraSans-Italic.woff2",
			weight: "400",
			style: "italic",
		},
	],
	variable: "--font-sans-serif",
});
