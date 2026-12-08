import localFont from "next/font/local";

export const meslo = localFont({
	src: [
		{
			path: "../public/fonts/LibertinusMono-Regular.ttf",
			weight: "400",
			style: "normal",
		},
	],
	variable: "--font-mono",
	fallback: ["monospace", "arial"],
});

export const serif = localFont({
	src: [
		{
			path: "../public/fonts/times.ttf",
			weight: "400",
			style: "normal",
		},
		{
			path: "../public/fonts/TimesNewRoman-Bold.ttf",
			weight: "700",
			style: "bold",
		},
	],
	variable: "--font-serif",
});

export const fira = localFont({
	src: [
		{
			path: "../public/fonts/FiraSans-Regular.ttf",
			weight: "400",
			style: "normal",
		},
		{
			path: "../public/fonts/FiraSans-Bold.ttf",
			weight: "700",
			style: "normal",
		},
		{
			path: "../public/fonts/FiraSans-BoldItalic.ttf",
			weight: "700",
			style: "italic",
		},
		{
			path: "../public/fonts/FiraSans-Italic.ttf",
			weight: "400",
			style: "italic",
		},
	],
	variable: "--font-fira",
});
