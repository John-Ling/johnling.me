"use client";
import { useEffect, useState } from "react";
import { motion, stagger } from "framer-motion";

import { lorenzCleanup, lorenzInit, lorenzNextFrame } from "@/components/ascii-display/animations";

import { AsciiDisplay } from "@/components/ascii-display";
import BadApple from "./BadApple";
import { HeroContactDetails } from "@/components/hero";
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

export function Hero() {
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

	const initSize = () => {
		if (typeof window === "undefined") {
			return { width: 65, height: 20, fontSize: 1 } as CanvasSize;
		}

		let fontSize = 0.2;
		if (isMobile) {
			fontSize = 0.22;
		}

		if (isTablet) {
			fontSize = 0.5;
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

	const { framebuffer: lorenzFramebuffer } = useAsciiAnimation({
		type: "standard",
		size: canvasSize,
		nextFrame: lorenzNextFrame,
		cleanup: lorenzCleanup,
		initCanvas: lorenzInit,
	});

	if (specialEnabled && rendered) {
		return <BadApple />;
	}

	return (
		<>
			<div>
				<div className="mx-auto h-[88vh]  w-11/12 md:mt-4 mb-10 lg:mb-0 flex justify-center">
					<div className="flex flex-col w-full lg:w-1/2 z-20 pl-2 ">
						<div className="text-5xl z-0 text-left">
							<h1 className="m-0 pb-2 leading-none">John Ling</h1>
						</div>
						<HeroContactDetails />
						<div className="mt-auto md:mt-2 max-w-md ">
							<p>
								Melbourne-based, full-stack developer with interests in infrastructure, low-level systems and visual
								design. Specifically, I&apos;m a Computer Science graduate from the University of Melbourne with
								experience building systems through internships and technical club roles.
							</p>
							<p className="mt-2 md:mt-4">
								Currently, I&apos;m building out a flybuys-like membership system for my Computer Science club to
								encourage more people to come to our events. On the side, I&apos;ve been messing around with AI agents
								to try automate the boring stuff on my computer.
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
