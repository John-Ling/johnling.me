"use client";
import { AnimatePresence } from "framer-motion";
import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/projects/";
import { ProjectModal } from "@/components/projects/";
import { useProjectModal } from "@/hooks";
import { Project } from "@/types/projects/project";

export default function ProjectsPage() {
	const { selectedProject, modalOpened, onProjectSelect, onClose } = useProjectModal();

	const requiresBorder = (title: string) => {
		return title.toLowerCase() === "internship project: workflow builder";
	};

	return (
		<>
			<AnimatePresence>
				{" "}
				{modalOpened && selectedProject !== undefined && <ProjectModal project={selectedProject} onClose={onClose} />}
			</AnimatePresence>
			<title>Projects</title>
			<h1 className="text-5xl font-serif mb-10">My Projects</h1>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-11">
				{projects.map((project: Project, i: number) => {
					return (
						<ProjectCard key={i} project={project} border={requiresBorder(project.title)} onSelect={onProjectSelect} />
					);
				})}
			</div>
		</>
	);
}
