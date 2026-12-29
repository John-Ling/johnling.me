import localFont from "next/font/local"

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
			style: "normal",
		},
	],
	variable: "--font-mono",
	fallback: ["monospace"],
})
export const header = localFont({
	src: [
		// {
		// 	path: "../public/fonts/DMSerifText-Regular.woff2",
		// 	weight: "400",
		// 	style: "normal",
		// },
		// {
		// 	path: "../public/fonts/Pixelta.woff2",
		// 	weight: "400",
		// 	style: "normal",
		// },

		{
			path: "../public/fonts/Oswald-Bold.woff2",
			weight: "700",
			style: "normal",
		},
		// {
		// 	path: "../public/fonts/TimesNewRoman-Bold.woff2",
		// 	weight: "700",
		// 	style: "bold",
		// },
	],
	variable: "--font-header",
})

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
})
