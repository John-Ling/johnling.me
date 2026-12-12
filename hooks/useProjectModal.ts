import { Project } from "@/types/projects/project";
import { useState } from "react";

export function useProjectModal() {
	const [selectedProject, setSelectedProject] = useState<Project | undefined>(undefined);
	const [modalOpened, setModalOpened] = useState<boolean>(false);

	const onProjectSelect = (project: Project) => {
		setSelectedProject(project);
		setModalOpened(true);
	};

	const onClose = () => {
		setModalOpened(false);
	};

	return { selectedProject, modalOpened, onProjectSelect, onClose };
}
