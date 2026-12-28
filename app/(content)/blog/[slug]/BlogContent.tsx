"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import style from "./markdown.module.css";

interface Props {
	title: string;
	date: string;
	updated?: string;
	children?: React.ReactNode;
}

export default function BlogContent({ children, title, date, updated }: Props) {
	const [fontActive, setFontActive] = useState<"SANS" | "SERIF">("SERIF");

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<article
			className={`max-w-[1920px] w-full lg:w-10/12 mx-auto md:mx-0 ${style.markdown} ${fontActive === "SANS" ? style.sans : style.serif} text-sm pb-5`}
		>
			<Link className={`link ${style.back}`} href="/blog">
				Back
			</Link>

			<button
				className="block mt-2 mb-4 text-base"
				onClick={() => setFontActive((prev) => (prev === "SANS" ? "SERIF" : "SANS"))}
			>
				Toggle Font
			</button>
			<h1 className={`flex justify-between mt-2 mb-5 ${style.title}`}>{title}</h1>
			<p className="mb-5 text-sm text-foreground-muted font-sans ">{date}</p>
			{updated && <p className="mb-5 text-sm text-foreground-muted font-sans ">Updated: {updated}</p>}
			{children}
			<Link className={`link ${style.back}`} href="/blog">
				Back
			</Link>
		</article>
	);
}
