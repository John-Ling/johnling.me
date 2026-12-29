import Image from "next/image"

export const PhotoGrid = () => (
	<div className="lg:row-span-2 max-w-md">
		{/* Desktop Layout */}
		<div className="hidden md:grid grid-cols-3 grid-rows-2 gap-1">
			<div className="relative overflow-hidden col-span-2">
				<Image
					src={"/images/homepage/myself.webp"}
					height={580}
					width={772}
					className="h-auto z-30"
					alt="Picture of the creator of the website"
				/>
			</div>
			<div className="relative overflow-hidden">
				<Image src={"/images/homepage/nixie.webp"} alt="Nixie tubes" className="w-60 h-auto" fill />
			</div>
			<div className="relative overflow-hidden">
				<Image src={"/images/homepage/peking.webp"} alt="peking duck" className="h-auto w-60" fill />
			</div>
			<div className="relative overflow-hidden col-span-2">
				<Image src={"/images/homepage/study.webp"} alt="studying" className="h-auto" width={3042} height={4032} />
			</div>
		</div>

		{/* Mobile layout */}
		<div className="flex flex-col mx-auto max-w-sm md:hidden">
			<Image
				src={"/images/homepage/myself.webp"}
				width={772}
				height={580}
				className="block lg:hidden"
				alt="Picture of the creator of the website"
			/>
		</div>
	</div>
)
