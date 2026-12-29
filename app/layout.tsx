import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { mono, sansSerif, header } from "@/lib/font"
import "/styles/globals.css"

export const metadata: Metadata = {
	title: "John Ling",
	description: "John Ling's Website",
}

export const viewport: Viewport = {
	initialScale: 1,
	width: "device-width",
}

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="en" className={`${mono.variable} ${sansSerif.variable} ${header.variable} antialiased `}>
			<head>
				<link rel="preload" as="image" href="images/background.png" fetchPriority="high" />
			</head>
			<body className="overflow-x-hidden ">
				{children}
				<Analytics />
			</body>
		</html>
	)
}
