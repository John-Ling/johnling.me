export function HeroContactDetails() {
	const SEPARATOR = "::";
	return (
		<div className="flex flex-col justify-center md:justify-start  gap-1">
			<div>
				<p rel="noopener noreferrer" className="icon-link text-sm flex items-center gap-2 select-none">
					Email: hello[at]johnling[dot]me
				</p>
			</div>
			<div className="flex items-center">
				<div className="hover:text-orange transition-colors">
					<a
						href="https://github.com/John-Ling/"
						target="_blank"
						rel="noopener noreferrer"
						className="icon-link flex items-center gap-2 font-serif text-sm"
					>
						GitHub
					</a>
				</div>

				<span className="ml-2 mr-2 text-border">{SEPARATOR}</span>

				<div className="hover:text-orange transition-colors">
					<a
						href="https://www.linkedin.com/in/john-ling-721721243/"
						target="_blank"
						rel="noopener noreferrer"
						className="icon-link flex items-center gap-2 font-serif text-sm"
					>
						LinkedIn
					</a>
				</div>
				<span className="ml-2 mr-2 text-border">{SEPARATOR}</span>
				<div className="hover:text-orange transition-colors">
					<a
						href="https://drive.google.com/file/d/1xodmO2pz3MbT2dL2JpKiwFI51_W9tg6Z/view?usp=sharing"
						target="_blank"
						rel="noopener noreferrer"
						className="icon-link flex items-center gap-2 font-serif text-sm"
					>
						Resume
					</a>
				</div>
			</div>
		</div>
	);
}
