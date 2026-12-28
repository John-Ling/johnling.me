"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { AnimatePresence, motion, stagger } from "framer-motion"

interface NavLink {
	name: string
	target: string
}

export function Navbar() {
	const links: NavLink[] = [
		{ name: "Home", target: "/" },
		{ name: "About", target: "/about" },
		{ name: "Projects", target: "/projects" },
		{ name: "Blog", target: "/blog" },
	]

	const [mobileOpen, setMobileOpen] = useState<boolean>(false)
	const path: string = "/" + usePathname().split("/")[1]

	return (
		<div className="overflow-hidden max-w-[1920px]">
			<nav
				className={`mx-auto w-11/12 flex justify-between md:justify-start lg:justify-center  items-center transition-all duration-10  z-50 m-0 p-0 font-serif
        flex-row`}
			>
				<Link href="/" className="text-foreground md:hidden text-lg pl-2">
					{path !== "/" ? "John Ling" : ""}
				</Link>
				{/* mobile hamburger menu */}
				<button className="md:hidden p-2 z-50 text-lg" onClick={() => setMobileOpen(!mobileOpen)}>
					JMP
				</button>

				{/* desktop menu */}
				<div className={`hidden invisible mt-4 md:flex md:visible z-40 w-1/2`}>
					<NavbarMenu links={links} activeLink={path} onClick={() => setMobileOpen(false)} />
				</div>

				{/* mobile menu */}
				<div
					className={`absolute visible block md:invisible md:hidden top-12 w-full bg-background transition-all 
          ease-in-out duration-300 z-50`}
				>
					<div
						className={`transition-all ease-in-out z-50  ${mobileOpen ? "duration-300 opacity-100" : " duration-300 opacity-0 invisible"}`}
					>
						<AnimatePresence>
							{mobileOpen && <MobileMenu links={links} activeLink={path} onClick={() => setMobileOpen(false)} />}
						</AnimatePresence>
					</div>
				</div>
			</nav>
		</div>
	)
}

const mobileContainer = {
	hidden: { opacity: 0 },
	show: {
		opacity: 1,
		transition: {
			delayChildren: stagger(0.1),
		},
	},
	exit: {
		opacity: 0,
	},
}

const item = {
	hidden: { opacity: 0, transform: "translateY(8px)" },
	show: { opacity: 1, transform: "translateY(0px)" },
}

interface NavMenuProps {
	links: NavLink[]
	activeLink: string
	onClick: () => void
}

function NavbarMenu({ links, activeLink, onClick }: NavMenuProps) {
	return (
		<ul className="flex flex-col md:flex-row gap-x-2 gap-y-2 md:gap-x-6 align-middle md:mr-10">
			{links.map((link) => {
				return (
					<motion.li key={link.name} className="p-2" variants={item}>
						<Link
							onClick={onClick}
							className={`navlink w-screen md:w-auto `}
							aria-current={link.target === activeLink ? "page" : undefined}
							href={link.target}
						>
							{link.name}
						</Link>
					</motion.li>
				)
			})}
		</ul>
	)
}

function MobileMenu({ links, activeLink, onClick }: NavMenuProps) {
	return (
		<div className="fixed top-0 left-0 w-full min-h-screen z-30 font-serif bg-background">
			<motion.div className="flex justify-end" variants={mobileContainer} initial="hidden" animate="show" exit="exit">
				<div className="z-40 w-full ">
					<div className="mx-auto w-11/12 flex justify-end">
						<button onClick={onClick} className="p-2 text-lg">
							RET
						</button>
					</div>
					<ul className="pl-8">
						{links.map((link) => {
							return (
								<motion.li key={link.name} className="mb-3 mt-3" variants={item}>
									<Link
										href={link.target}
										onClick={onClick}
										className="text-3xl no-underline font-header"
										aria-current={link.target === activeLink ? "page" : undefined}
									>
										{`${link.name}`}
									</Link>
								</motion.li>
							)
						})}
					</ul>
				</div>
				{/* <div className="absolute w-full h-full bg-background z-30"></div> */}
			</motion.div>
		</div>
	)
}
