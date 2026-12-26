"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Project } from "@/types/projects/project";

interface ProjectModalProps {
	project: Project;
	onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const projectFolder = `/images/projects/${project.imageFolder}/0.png`;
	const tags = (
		<ul className="flex flex-wrap font-sans">
			{project.tags.map((tag: string) => {
				return (
					<li key={tag} className="pr-1 mb-1 text-xs select-none">
						<span className="bg-neutral text-xs  border-1 p-1 rounded-sm">{tag}</span>
					</li>
				);
			})}
		</ul>
	);

	// the native modal dialog gives us ESC, focus trapping, an inert background and focus restore.
	// it stays open while framer-motion plays the exit animation, and is closed just before unmount.
	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;

		if (!dialog.open) {
			dialog.showModal();
		}

		return () => {
			if (dialog.open) {
				dialog.close();
			}
		};
	}, []);

	const requiresBorder = (title: string) => {
		return title.toLowerCase() === "internship project: workflow builder";
	};

	return (
		<dialog
			ref={dialogRef}
			aria-label={project.title}
			className="m-0 h-full w-full max-w-none max-h-none overflow-y-auto border-0 bg-[transparent] p-0 [&::backdrop]:bg-[transparent] "
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
		>
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				className="fixed inset-0  bg-[#000000] bg-opacity-40"
				onMouseDown={onClose}
			/>
			<div className="flex min-h-full justify-center p-4 z-40 text-foreground">
				<motion.div
					initial={{ opacity: 0, transform: "translateY(8px)" }}
					animate={{ opacity: 1, transform: "translateY(0px)" }}
					exit={{ opacity: 0, transform: "translateY(8px)" }}
					className="bg-background border border-border p-3 w-full lg:w-7/12 h-fit  m-auto "
				>
					<button
						className="flex pr-2 pt-2 text-base justify-end items-center w-full focus:outline-none"
						onClick={onClose}
					>
						RET
					</button>
					<div className="lg:px-20 mx-auto">
						{/* <h2 className="font-header text-2xl mx-auto" >{project.title}</h2> */}

						<div
							className={`max-w-4xl mx-auto flex items-center justify-center my-4 ${requiresBorder(project.title) ? "border border-border" : ""}`}
						>
							<Image src={projectFolder} width={1920} height={1080} alt="Project image" />
						</div>
						<div className="flex flex-col w-full md:w-3/4 mx-auto">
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
		</dialog>
	);
}
