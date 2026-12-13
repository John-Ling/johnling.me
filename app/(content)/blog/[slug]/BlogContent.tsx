"use client";
import { useEffect } from "react";

interface Props {
	children?: React.ReactNode;
}

export default function BlogContent({ children }: Props) {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return <>{children}</>;
}
