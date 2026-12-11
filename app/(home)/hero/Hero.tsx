"use client";
import { useEffect, useState } from "react";
import { motion, stagger } from "framer-motion";

import { lorenz_cleanup, lorenz_init, lorenz_next_frame } from "@/components/ascii-display/animations";

import { AsciiDisplay } from "@/components/ascii-display";
import BadApple from "./BadApple";
import HeroContactDetails from "@/components/hero/hero_contact_details";
import { useAsciiAnimation } from "@/hooks";
import { CanvasSize } from "@/types/hero/CanvasSize";
import { breakpointLarge, breakpointMedium, breakpointSmall } from "@/hooks/useMediaQuery";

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
	const [specialEnabled] = useState<boolean>(() => {
		if (typeof window !== "undefined") {
			const searchParams = new URLSearchParams(window.location.search);
			return searchParams.has("apple");
		}

		return false;
	});
	const isMobile = breakpointSmall();
	const isTablet = breakpointMedium();
	const isDesktop = breakpointLarge();

	console.log("mobile ", isMobile);
	console.log("tablet ", isTablet);
	console.log("desktop ", isDesktop);

	const initSize = () => {
		if (typeof window === "undefined") {
			return { width: 65, height: 20, fontSize: 1 } as CanvasSize;
		}

		let fontSize = 0.6;
		if (isMobile) {
			fontSize = 0.4;
		}

		if (isTablet) {
			fontSize = 0.4;
		}

		if (isDesktop) {
			fontSize = 0.6;
		}

		const fontSizeInPixels = fontSize * 16; // 16 = 1rem
		const characterWidth = fontSizeInPixels * 0.6; // 0.6 = monospace aspect ratio
		const characterHeight = fontSizeInPixels + 3;

		return {
			width: Math.floor(window.innerWidth / characterWidth),
			height: Math.floor(window.innerHeight / characterHeight),
			fontSize: fontSize,
		};
	};

	useEffect(() => {
		setCanvasSize(initSize());
		setRendered(true);
	}, []);

	useEffect(() => {
		const resizeCanvas = () => setCanvasSize(initSize());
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
							<h1 className="m-0 pb-2 leading-none ">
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
				className="flex absolute z-0 top-0 w-full justify-center"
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
