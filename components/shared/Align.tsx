import React from "react";

interface Props {
	children: React.ReactNode;
}

export function Align({ children }: Props) {
	return (
		<div className={`min-h-screen w-11/12 flex justify-center mx-auto pt-10`}>
			<div className="flex flex-col lg:w-1/2 z-20 pl-2">{children}</div>
		</div>
	);
}
