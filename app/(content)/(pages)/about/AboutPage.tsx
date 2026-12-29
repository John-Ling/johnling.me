import { PhotoGrid } from "@/components/photo-grid"
import { Align } from "@/components/shared"

export function AboutPage() {
	return (
		<Align>
			<h1 className="text-2xl mb-2 text-red">About Me</h1>
			<div className="flex flex-col md:flex-row gap-2">
				<div>
					<p className="max-w-md">
						I started coding back in 2019 when I wrote a Python script using to play Kahoot for me using Selenium; it
						was fun so I&apos;ve kept going and haven&apos;t stopped since. This website was first deployed in 2022 as
						part of an online course. I&apos;ve kept it around to host my technical articles and provide a canvas for
						exploring web design (currently on the 5th redesign of this site).
					</p>
					<ul className="mt-2 mb-2">
						<li>Things I like:</li>
						<li>- Programming (especially low-level stuff)</li>
						<li>- Restoring and working with old technology</li>
						<li>- Early-2000s style photography</li>
						<li>- Using Bash and agents to automate drudgery</li>
						<li>- Self-hosting my daily services on my homelab</li>
						<li>- Cooking and eating various styles of roast duck</li>
						<li>- Writing</li>
					</ul>
				</div>
				<div className="md:mb-4">
					<PhotoGrid />
				</div>
			</div>
		</Align>
	)
}
