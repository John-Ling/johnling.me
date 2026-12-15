import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/shared";
import type { Metadata, Viewport } from "next";
import { monoAscii, mono, serif, sansSerif, header } from "@/lib/font";
import "/styles/globals.css";

export const metadata: Metadata = {
	title: "John Ling",
	description: "John Ling's Website",
};

export const viewport: Viewport = {
	initialScale: 1,
	width: "device-width",
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${monoAscii.variable} ${mono.variable} ${serif.variable} ${sansSerif.variable} ${header.variable} antialiased`}
		>
			<head>
				{/* <link rel="preload" as="image" href="images/background.png" fetchPriority="high" /> */}
				<link
					rel="stylesheet"
					type="text/css"
					href="https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/devicon.min.css"
				/>
			</head>
			<body className="overflow-x-hidden">
				<Navbar />
				<main className="max-w-[1920px]">
					{children}
					<Analytics />
				</main>
			</body>
		</html>
	);
}
