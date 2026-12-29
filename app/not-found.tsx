import Link from "next/link"

export default function NotFoundPage() {
	return (
		<div className="h-[90vh] flex flex-col items-center justify-center">
			<h2 className="text-8xl font-header mb-2">404</h2>
			<Link href="/" className="link">
				Return Home
			</Link>
		</div>
	)
}
