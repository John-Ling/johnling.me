import matter from "gray-matter";
import { getPost, getSortedPosts } from "@/lib/posts";
import { compileMDX } from "next-mdx-remote/rsc";
import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

import "katex/dist/katex.min.css";
import style from "./markdown.module.css";
import BlogContent from "./BlogContent";

const BASE_URL = "https://blog-posts-607.pages.dev";
type Params = {
	params: Promise<{ slug: string }>;
};

export default async function Page(props: Params) {
	const { slug } = await props.params;
	const raw = await fetch(`${BASE_URL}/content/${slug}/content.mdx`).then((r) => r.text());
	const { data } = matter(raw);
	const title = data.title;
	const date = data.date;
	const updated = data.updated;
	const { content } = await compileMDX({
		source: raw,
		options: {
			parseFrontmatter: true,
			blockJS: false, // Needed to prevent codeblock's string literals being blocked
			mdxOptions: {
				remarkPlugins: [remarkGfm, remarkMath],
				rehypePlugins: [
					[
						rehypeRaw,
						{
							passThrough: [
								"mdxjsEsm",
								"mdxFlowExpression",
								"mdxJsxFlowElement",
								"mdxJsxTextElement",
								"mdxTextExpression",
							],
						},
					],
					[rehypeHighlight, { ignoreMissing: true }],
					[rehypeKatex, { throwOnError: false, strict: false }],
				],
			},
		},
		components: { CodeBlock },
	});

	return (
		<>
			<title>{title}</title>
			<BlogContent title={title} date={date} updated={updated}>
				{content}
			</BlogContent>
		</>
	);
}

export async function generateStaticParams() {
	const posts = await getSortedPosts();
	return posts.map((p) => ({ slug: p.slug, title: p.title, date: p.date }));
}

export async function generateMetadata({ params }: Params) {
	const { slug } = await params;
	const post = await getPost(slug);
	return { title: post.title, description: post.date };
}
