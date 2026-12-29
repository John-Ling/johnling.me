"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Project } from "@/types/projects/project"

interface ProjectModalProps {
	project: Project
	onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
	const projectFolder = `/images/projects/${project.imageFolder}/0.png`
	const tags = (
		<ul className="flex flex-wrap font-sans">
			{project.tags.map((tag: string) => {
				return (
					<li key={tag} className="pr-1 mb-1 text-xs select-none">
						<span className="bg-neutral text-xs  border-1 p-1 rounded-sm">{tag}</span>
					</li>
				)
			})}
		</ul>
	)

	return (
		<div className={`fixed inset-0 z-40 flex items-center justify-center`}>
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				style={{ willChange: "opacity" }}
				className="absolute w-full h-full bg-grey-dark bg-opacity-80 z-70"
				onMouseDown={onClose}
			/>
			<motion.div
				initial={{ opacity: 0, y: 8 }}
				animate={{ opacity: 1, y: 0 }}
				exit={{ opacity: 0, y: 8 }}
				style={{ willChange: "opacity, transform" }}
				className="bg-card rounded-sm p-3 w-11/12 lg:w-7/12 h-fit z-80"
			>
				{/* button at top of card above picture for tablet and mobile */}
				<button
					className="flex pr-2 pt-2 justify-end items-center w-full text-lg font-header text-red"
					onClick={onClose}
					type="button"
				>
					RET
				</button>
				<div className="lg:px-20 mx-auto">
					<div className="max-w-screen-2xl mx-auto flex items-center justify-center my-4">
						<Image src={projectFolder} width={1920} height={1080} quality={90} alt="Project image" />
					</div>
					<div className="flex flex-col w-full md:w-3/4 ">
						{tags}
						<div className="space-y-2 mt-2 mb-2 max-h-52 md:max-h-none overflow-y-auto md:overflow-y-visible mx-auto">
							{project.description.split(/\n\s*\n/).map((paragraph, i) => (
								<p key={i} className="whitespace-pre-line">
									{paragraph}
								</p>
							))}
						</div>
						<Link
							className={`text-sm no-underline mb-2 w-fit ${!project.sourceURL ? "pointer-events-none text-muted-white border-none" : "link"}`}
							href={project.sourceURL ? project.sourceURL : "/"}
							target="_blank"
							rel="noopener"
						>
							{project.sourceLabel}
						</Link>
					</div>
				</div>
			</motion.div>
		</div>
	)
}
