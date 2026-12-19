import Link from "next/link";
import type { BlogPost } from "@/types/blogs/blog_post";

interface Props {
	posts: BlogPost[];
}

interface YearSection {
	year: string;
	posts: BlogPost[];
}

// Expects DD/MM/YYYY
function getYear(date: string): string {
	return date.split("/")[2];
}

// DD/MM/YYYY => "JAN 05"
function formatDate(date: string): string {
	const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
	const [day, month] = date.split("/");
	return `${months[parseInt(month, 10) - 1]} ${parseInt(day, 10).toString().padStart(2, "0")}`;
}

function groupByYear(posts: BlogPost[]): YearSection[] {
	const sections: YearSection[] = [];
	let previousYear: string | null = null;

	for (const post of posts) {
		const year = getYear(post.date);
		if (year !== previousYear) {
			sections.push({ year, posts: [post] });
			previousYear = year;
		} else {
			sections[sections.length - 1].posts.push(post);
		}
	}

	return sections;
}

export function BlogList({ posts }: Props) {
	const sections = groupByYear(posts);

	return (
		<>
			{sections.map(({ year, posts }) => (
				<section className="mb-12" key={year}>
					<h2 className="mb-2 text-2xl font-header">{year}</h2>
					<ul>
						{posts.map((post, i) => (
							<li key={post.slug}>
								<div
									className={`pb-3 pt-3 flex items-baseline justify-between gap-8 ${i !== posts.length - 1 ? "border-b border-border border-dashed" : ""} md:gap-4`}
								>
									<Link className="flex-" href={`/blog/${post.slug}`}>
										<span className="link">{post.title}</span>
									</Link>
									<time className="shrink-0 whitespace-nowrap text-xs font-mono text-foreground-muted">
										{formatDate(post.date)}
									</time>
								</div>
							</li>
						))}
					</ul>
				</section>
			))}
		</>
	);
}
