"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"

interface NavLink {
	name: string
	target: string
}

export function Navbar() {
	const links: NavLink[] = [
		{ name: "Home", target: "/" },
		{ name: "About", target: "/about" },
		{ name: "Projects", target: "/projects" },
		{ name: "blog", target: "/blog" },
	]

	const path: string = "/" + usePathname().split("/")[1]

	return (
		<div className="overflow-hidden max-w-[1920px]">
			<nav
				className={`mx-auto w-11/12 flex justify-end md:justify-start xl:justify-center  items-start transition-all duration-10 m-0 p-0 flex-row`}
			>
				<div className={`mt-4 w-full md:w-1/2 z-10`}>
					<NavbarMenu links={links} activeLink={path} />
				</div>
			</nav>
		</div>
	)
}

const item = {
	hidden: { opacity: 0, transform: "translateY(8px)" },
	show: { opacity: 1, transform: "translateY(0px)" },
}

interface NavMenuProps {
	links: NavLink[]
	activeLink: string
}

function NavbarMenu({ links, activeLink }: NavMenuProps) {
	return (
		<ul className="flex gap-x-2 gap-y-2 md:gap-x-6 align-middle md:mr-10 ">
			{links.map((link) => {
				return (
					<motion.li key={link.name} className="p-2" variants={item}>
						<Link
							className={`navlink w-screen md:w-auto font-mono text-sm hover:text-blue ${link.target === activeLink ? "text-blue" : ""}`}
							aria-current={link.target === activeLink ? "page" : undefined}
							href={link.target}
						>
							{`.${link.name.toLowerCase()}`}
						</Link>
					</motion.li>
				)
			})}
		</ul>
	)
}
