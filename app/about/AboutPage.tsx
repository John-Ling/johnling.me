import Image from "next/image";
import myself_vertical from "@/public/images/homepage/myself.jpg";
import nixie from "@/public/images/homepage/nixie.png";
import peking from "@/public/images/homepage/peking.jpg";
import study from "@/public/images/homepage/study.jpg";
import { Align } from "@/components/shared";

export function AboutPage() {
	return (
		<Align>
			<h1 className="text-5xl font-serif mb-4">About Me</h1>
			<p className="max-w-md">
				In 2026, I graduated with a degree in Computer Science from the University of Melbourne. I built this website
				back in 2022 as part of an online course. Since then, however, I&apos;ve kept it around to host my technical
				articles and provide a canvas for making fun visuals.
			</p>
			<p className="max-w-md mt-4">
				Beyond programming (biggest hobby), I like cooking, Linux ricing and I&apos;m getting into retro photography
				with my 3DS.
			</p>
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
