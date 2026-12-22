import { Project } from "@/types/projects/project";
import Image from "next/image";

interface Props {
	project: Project;
	onSelect: (project: Project) => void;
	border: boolean;
}

export function ProjectCard({ project, onSelect, border = false }: Props) {
	const MAX_TAG_COUNT = 5;
	const projectFolder = `/images/projects/${project.imageFolder}/0.png`;

	const on_click = () => {
		onSelect(project);
	};

	return (
		<div className="bg-background border shadow-md border-dotted border-border p-3 h-90 max-w-md">
			<h2 onClick={on_click} className={`text-lg mb-2 mt-2 select-none`}>
				{project.title}
			</h2>
			<h3 className="text-sm mb-4 text-foreground-muted">{project.shortDescription}</h3>
			{project.imageFolder === null ? (
				<p>{project.description}</p> // if no image exists just render text
			) : (
				<div className={`overflow-hidden ${border ? "border-border border" : ""}`}>
					<Image
						className="transition-all duration-500 hover:scale-105 hover:cursor-pointer border-0 rounded-none aspect-video object-cover"
						alt="Project image"
						src={projectFolder}
						width={1920}
						height={1080}
						quality={80}
						onClick={on_click}
					/>
				</div>
			)}
			<ul className="flex flex-wrap mt-1 mb-2 font-sans select-none">
				{project.tags.map((tag: string, index) => {
					if (index < MAX_TAG_COUNT) {
						return (
							<li key={tag} className="pt-1 pr-1 text-xs">
								<span className="bg-neutral border-1 p-1 pointer-events-none rounded-sm ">{tag}</span>
							</li>
						);
					} else if (index === MAX_TAG_COUNT) {
						return (
							<li key={"..."} className="pt-1 text-xs">
								<span className="pl-1 pr-1 select-none pointer-events-none">...</span>
							</li>
						);
					}
				})}
			</ul>
		</div>
	);
}
