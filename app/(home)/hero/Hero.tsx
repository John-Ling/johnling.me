"use client";
import { useEffect, useState } from "react";
import { motion, resize, stagger } from "framer-motion";

import { lorenz_cleanup, lorenz_init, lorenz_next_frame } from "@/components/ascii-display/animations";

import { check_special, init_size } from "./utils";
import { AsciiDisplay } from "@/components/ascii-display";
import BadApple from "./BadApple";
import HeroContactDetails from "@/components/hero/hero_contact_details";
import { useAsciiAnimation } from "@/hooks";
import { CanvasSize } from "@/types/hero/CanvasSize";

const container = {
	hidden: { opacity: 0 },
	show: {
		opacity: 1,
		transition: {
			delayChildren: stagger(0.1),
		},
	},
};

export default function Hero() {
	const [rendered, setRendered] = useState<boolean>(false);
	const [canvasSize, setCanvasSize] = useState<CanvasSize | null>(null);
	const [specialEnabled] = useState<boolean>(check_special());

	useEffect(() => {
		setCanvasSize(init_size());
		setRendered(true);
	}, []);

	useEffect(() => {
		console.log("attached listener");
		const resizeCanvas = () => setCanvasSize(init_size());
		window.addEventListener("resize", resizeCanvas);

		return () => {
			window.removeEventListener("resize", resizeCanvas);
		};
	}, []);

	const { framebuffer: lorenzFramebuffer } = useAsciiAnimation({
		type: "standard",
		size: canvasSize,
		nextFrame: lorenz_next_frame,
		cleanup: lorenz_cleanup,
		initCanvas: lorenz_init,
	});

	if (specialEnabled && rendered) {
		return <BadApple />;
	}

	return (
		<>
			<div>
				<div className="mx-auto w-11/12 mt-10 mb-10 lg:mb-0 flex items-center justify-center">
					<div className="flex flex-col lg:w-1/2 z-20 ">
						<div className="text-6xl z-0 text-left font-serif">
							<h1 className="m-0 pb-2 leading-none font-serif">
								John <span className="">Ling</span>
							</h1>
						</div>
						<HeroContactDetails />
						<div className="text-sm mt-2 max-w-md">
							<p className="text-left">
								Melbourne-based, full-stack developer with interests in visual design and low-level systems. Currently,
								I&apos;m building a system to aggregate tech jobs and events in Melbourne.
							</p>
						</div>
					</div>
				</div>
			</div>
			{/* background ascii display */}
			<motion.div
				variants={container}
				initial="hidden"
				animate="show"
				className="hidden lg:flex absolute z-0 top-0 w-full justify-center"
			>
				<div className="relative">
					{rendered && !specialEnabled && (
						<AsciiDisplay fontSize={canvasSize?.fontSize} framebuffer={lorenzFramebuffer} />
					)}
				</div>
			</motion.div>
		</>
	);
}
