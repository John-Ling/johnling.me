import { Navbar } from "@/components/shared"

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<>
			<Navbar />
			<main className="max-w-[1920px]">{children}</main>
		</>
	)
}
