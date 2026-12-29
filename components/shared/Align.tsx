import React from "react"

interface Props {
	children: React.ReactNode
}

export function Align({ children }: Props) {
	return (
		<div className={`w-11/12 flex justify-center mx-auto pt-1 md:pt-4`}>
			<div className="flex flex-col w-full xl:w-1/2 lg:w-full z-20 pl-2">{children}</div>
		</div>
	)
}
