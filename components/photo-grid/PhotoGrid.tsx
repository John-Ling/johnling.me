import Image from "next/image";
import myself_vertical from "@/public/images/homepage/myself.jpg";
import nixie from "@/public/images/homepage/nixie.png";
import peking from "@/public/images/homepage/peking.jpg";
import study from "@/public/images/homepage/study.jpg";

export const PhotoGrid = () => (
	<div className="lg:row-span-2 max-w-md">
		{/* Desktop Layout */}
		<div className="hidden md:grid grid-cols-3 grid-rows-2 gap-1">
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

		{/* Mobile layout */}
		<div className="flex flex-col mx-auto max-w-sm md:hidden">
			<Image src={myself_vertical} className="block lg:hidden" alt="Picture of the creator of the website" />
		</div>
	</div>
);
