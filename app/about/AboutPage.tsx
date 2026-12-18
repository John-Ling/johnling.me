import Image from "next/image";
import myself_vertical from "@/public/images/homepage/myself.jpg";
import nixie from "@/public/images/homepage/nixie.png";
import peking from "@/public/images/homepage/peking.jpg";
import study from "@/public/images/homepage/study.jpg";
import { Align } from "@/components/shared";

export function AboutPage() {
	return (
		<Align>
			<h1 className="text-4xl mb-4">About Me</h1>
			<p className="max-w-md">
				I started programming back in 2019 where I built a Python Kahoot bot with Selenium. It was fun so I&apos;ve kept
				going ever since. This website was first deployed in 2022 as part of an online course. I&apos;ve kept it around
				to host my technical articles and provide a canvas for exploring web design (currently on the 4th redesign of
				this site).
			</p>
			<ul className="mt-4">
				<li>Things I like:</li>
				<li>- Low-level programming</li>
				<li>- Early-2000s style photography</li>
				<li>- Restoring and working with old technology</li>
				<li>- Deploying services and infra on my home lab</li>
				<li>- Shell scripting to improve terminal workflows</li>
				<li>- Writing</li>
				<li>- Cooking and eating various styles of roast duck</li>
			</ul>
			<div className="lg:row-span-2 max-w-md mt-10 mb-10">
				{/* Desktop Layout */}
				<div className="hidden lg:grid grid-cols-3 grid-rows-2 gap-1">
					<div className="relative overflow-hidden col-span-2">
						<Image src={myself_vertical} className="h-auto z-30" priority alt="Picture of the creator of the website" />
					</div>
					<div className="relative overflow-hidden">
						<Image src={nixie} alt="Dog" className="w-60 h-auto" fill priority />
					</div>
					<div className="relative overflow-hidden">
						<Image src={peking} alt="peking duck" className="h-auto w-60" fill priority />
					</div>
					<div className="relative overflow-hidden col-span-2">
						<Image src={study} alt="studying" className="h-auto" width={3042} height={4032} priority />
					</div>
				</div>

				{/* Medium / tablet layout */}
				<div className="hidden lg:hidden md:grid md:grid-cols-1 gap-3">
					<div className="relative">
						<Image
							src={myself_vertical}
							priority
							className="block lg:hidden"
							alt="Picture of the creator of the website"
						/>
					</div>
					<div className="flex lg:hidden gap-3">
						<div className="relative flex-1">
							<Image src={peking} alt="peking duck" className="h-auto w-52" fill />
						</div>
						<div className="relative flex-1">
							<Image src={nixie} alt="nixie tubes" className="h-auto" />
						</div>
					</div>
				</div>

				{/* Mobile layout */}
				<div className="flex flex-col mx-auto max-w-sm md:hidden">
					<Image src={myself_vertical} className="block lg:hidden" alt="Picture of the creator of the website" />
				</div>
			</div>
		</Align>
	);
}
