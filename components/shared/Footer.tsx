interface Props {
	updatedOn: string
}

export function Footer({ updatedOn }: Props) {
	// Formatting is important don't touch
	const asciiBanner = String.raw`       __      __             __    _            
      / /___  / /_  ____     / /   (_)___  _____
 __  / / __ \/ __ \/ __ \   / /   / / __ \/ __  /
/ /_/ / /_/ / / / / / / /  / /___/ / / / / /_/ / 
\____/\____/_/ /_/_/ /_/  /_____/_/_/ /_/\__, /  
                                        /____/`
	return (
		<footer className="flex flex-row p-3 mt-auto mb-4 justify-between items-center shadow-md bg-card w-11/12 lg:w-1/2  mx-auto text-sm">
			<div className="flex w-full items-center justify-between" aria-hidden>
				<div className="flex flex-col items-center w-full">
					<p aria-hidden className="text-[0.67rem] leading-snug tracking-[-0.1em] whitespace-pre select-none font-mono">
						{asciiBanner}
					</p>
					<span className=" mt-3 lg:ml-3 font-mono font-bold">
						Last updated on <span className="">{updatedOn}</span>
					</span>
				</div>
			</div>
		</footer>
	)
}
