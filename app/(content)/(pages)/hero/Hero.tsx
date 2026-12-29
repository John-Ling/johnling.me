"use client"
import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { lorenzBottomRow, lorenzCleanup, lorenzInit, lorenzNextFrame } from "@/components/ascii-display/animations"

import { AsciiDisplay } from "@/components/ascii-display"
import { charHeightPx, charWidthPx } from "@/components/ascii-display/geometry"
import BadApple from "./BadApple"
import { HeroContactDetails } from "@/components/hero"
import { useAsciiAnimation } from "@/hooks"
import { CanvasSize } from "@/types/hero/CanvasSize"
import { breakpointLarge, breakpointMedium, breakpointSmall } from "@/hooks/useMediaQuery"
import { FadeIn } from "@/components/shared"

// Gap measured in pixels between the attractor's lowest rendered point and the top of the hero splash on small viewports
const TEXT_GAP = 8
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect
export function Hero() {
	const [rendered, setRendered] = useState<boolean>(false)
	const [canvasSize, setCanvasSize] = useState<CanvasSize | null>(null)
	const [mobileMarginTop, setMobileMarginTop] = useState<number | null>(null)
	const textWrapRef = useRef<HTMLDivElement>(null)
	const [specialEnabled] = useState<boolean>(() => {
		if (typeof window !== "undefined") {
			const searchParams = new URLSearchParams(window.location.search)
			return searchParams.has("apple")
		}

		return false
	})
	const isMobile = breakpointSmall()
	const isTablet = breakpointMedium()
	const isDesktop = breakpointLarge()

	const initSize = () => {
		if (typeof window === "undefined") {
			return { width: 65, height: 20, fontSize: 1 } as CanvasSize
		}

		let fontSize = 0.2
		if (isMobile) {
			fontSize = 0.22
		}

		if (isTablet) {
			fontSize = 0.5
		}

		if (isDesktop) {
			fontSize = 0.6
		}

		const characterWidth = charWidthPx(fontSize)
		const characterHeight = charHeightPx(fontSize)

		return {
			width: Math.floor(window.innerWidth / characterWidth),
			height: Math.floor(window.innerHeight / characterHeight),
			fontSize: fontSize,
		}
	}

	useIsomorphicLayoutEffect(() => {
		setCanvasSize(initSize())
		setRendered(true)
	}, [])

	// On small viewports, anchor the hero text just below the attractor's
	// lowest rendered point. The text stays in normal flow so short screens can
	// scroll; the navbar offset is measured from the wrapper's current position
	// (before any margin is applied) so the alignment is exact.
	useIsomorphicLayoutEffect(() => {
		if (!rendered || !isMobile || !canvasSize) {
			return
		}

		const element = textWrapRef.current
		if (element === null) {
			return
		}

		const navbarOffsetPx = element.getBoundingClientRect().top
		const bottomRow = lorenzBottomRow(canvasSize.height, true)
		const offsetTop = bottomRow * charHeightPx(canvasSize.fontSize) + TEXT_GAP
		setMobileMarginTop(Math.max(0, offsetTop - navbarOffsetPx))
	}, [rendered, isMobile, canvasSize])

	const { framebuffer: lorenzFramebuffer } = useAsciiAnimation({
		type: "standard",
		size: canvasSize,
		nextFrame: lorenzNextFrame,
		cleanup: lorenzCleanup,
		initCanvas: lorenzInit,
	})

	if (specialEnabled && rendered) {
		return <BadApple />
	}

	const applyMobileAnchor = isMobile && mobileMarginTop !== null

	return (
		<>
			<div>
				<div
					ref={textWrapRef}
					style={applyMobileAnchor ? { marginTop: `${mobileMarginTop}px` } : undefined}
					className={
						applyMobileAnchor
							? "mx-auto w-11/12 mb-10 flex justify-center"
							: "hero-text--pending mx-auto h-[88vh] w-11/12 md:mt-4 mb-10 lg:mb-0 flex justify-center"
					}
				>
					<div className="flex flex-col w-full lg:w-1/2 z-20 pl-2 mt-auto md:mt-0">
						<div className="text-4xl z-0 text-left">
							<h1 className="m-0 pb-2 leading-none font-bold">John Ling</h1>
						</div>
						<HeroContactDetails />
						<div className={applyMobileAnchor ? "mt-2 max-w-md" : "mt-auto md:mt-2 max-w-md "}>
							<p>
								Melbourne-based, full-stack developer interested in design and infrastructure. I&apos;m a CS graduate
								from the University of Melbourne with experience building and owning projects across multiple
								internships.
							</p>
							<p className="mt-2">
								Currently, I&apos;m scaling a points-based membership system I built this year for my university&apos;s
								CS club for a full 2027 release.
							</p>
						</div>
					</div>
				</div>
			</div>
			{/* background ascii display */}
			<FadeIn className="flex absolute z-0 top-0 w-full justify-center">
				<div className="relative">
					{rendered && !specialEnabled && (
						<AsciiDisplay fontSize={canvasSize?.fontSize} framebuffer={lorenzFramebuffer} />
					)}
				</div>
			</FadeIn>
		</>
	)
}
