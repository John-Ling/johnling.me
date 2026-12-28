import { motion, stagger } from "framer-motion"
import React from "react"
const container = {
	hidden: { opacity: 0 },
	show: {
		opacity: 1,
		transition: {
			delayChildren: stagger(0.1),
		},
	},
}

interface Props {
	className?: string
	children: React.ReactNode
}

export function FadeIn({ className = "", children }: Props) {
	return (
		<motion.div
			variants={container}
			initial="hidden"
			animate="show"
			// exit={{ opacity: 0 }}
			className={className}
		>
			{children}
		</motion.div>
	)
}
