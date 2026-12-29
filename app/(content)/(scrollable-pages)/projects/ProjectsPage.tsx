"use client"
import { AnimatePresence } from "framer-motion"
import { projects } from "@/lib/projects"
import { ProjectCard } from "./ProjectCard"
import { ProjectModal } from "./ProjectModal"
import { useProjectModal } from "./useProjectModal"
import { Project } from "@/types/projects/project"
import { FadeIn } from "@/components/shared"

export default function ProjectsPage() {
	const { selectedProject, modalOpened, onProjectSelect, onClose } = useProjectModal()
	return (
		<>
			<AnimatePresence>
				{modalOpened && selectedProject !== undefined && (
					<ProjectModal key={selectedProject.title} project={selectedProject} onClose={onClose} />
				)}
			</AnimatePresence>
			<title>Projects</title>
			<h1 className="text-2xl mb-4 text-red">Projects</h1>
			<FadeIn>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-11">
					{projects.map((project: Project, i: number) => {
						return <ProjectCard key={i} project={project} onSelect={onProjectSelect} />
					})}
				</div>
			</FadeIn>
		</>
	)
}
