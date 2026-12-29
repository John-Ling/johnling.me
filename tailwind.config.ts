// /** @type {import('tailwindcss').Config} */
import type { Config } from "tailwindcss"

const config: Config = {
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	darkMode: "selector",
	theme: {
		extend: {},
		colors: {
			background: "#171A1F",
			foreground: "#CACACA",
			"foreground-muted": "#8c8c8c",
			border: "#8c8c8c",
			neutral: "#23262c",
			card: "#1b1e24",
			accent: "#89e979",
			// accent: "#A16347",
			link: "#448C27",
			"link-visited": "#551A8B",
			orange: "#c5571c",
			"orange-light": "#fd7202",
			indigo: {
				light: "#1d1e29",
				normal: "#222331",
			},
			grey: {
				light: "#22262E",
				normal: "#171A1F",
				dark: "#0D0F12",
				card: "#14171b",
				muted: "#575757",
			},
			blue: "#82AAFF",
			green: "#50FA7B",
			red: "#b95659",
			yellow: "#FFCB6B",
			magenta: "#C792EA",
			cyan: "#8BE9FD",
			teal: "#73DACA",
		},
		keyframes: {
			fade_down: {
				"0%": { transform: "translateY(-0.5rem)", opacity: "0" },
				"100%": { transform: "translateY(0)", opacity: "1" },
			},
			fade_up: {
				"0%": { transform: "translateY(0.5rem)", opacity: "0" },
				"100%": { transform: "translateY(0)", opacity: "1" },
			},
			flicker_on: {
				"0%": { color: "#2e2e2e" },
				"20%": { color: "#a63700" },
				"40%": { color: "#2e2e2e" },
				"80%": { color: "#FF5500" },
				"100%": { color: "#FF5500" },
			},
			float: {
				"0%, 100%": { transform: "translateY(0)" },
				"50%": { transform: "translateY(-5px)" },
			},
			"float-inverse": {
				"0%, 100%": { transform: "translateY(-5px)" },
				"50%": { transform: "translateY(0)" },
			},
			scanlines: {
				"0%": { backgroundPosition: "0 0" },
				"100%": { backgroundPosition: "0 100%" },
			},
		},
		animation: {
			"fade-up": "fade_up 0.4s ease-out forwards",
			"fade-down": "fade_down 0.4s ease-out forwards",
			"flicker-on": "flicker_on 1s linear forwards",
			float: "float 3s ease-in-out infinite",
			"float-inverse": "float-inverse 3s ease-in-out infinite",
			scanlines: "scanlines 10s linear infinite",
		},
		fontFamily: {
			mono: ["var(--font-mono)"],
			sans: ["var(--font-sans-serif)"],
			header: ["var(--font-header)"],
		},
	},
	plugins: [],
}

export default config
