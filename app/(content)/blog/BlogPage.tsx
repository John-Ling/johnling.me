import { BlogList } from "@/components/blog";
import { getSortedPosts } from "@/lib/posts";
import type { BlogPost } from "@/types/blogs/blog_post";

export default async function BlogPage() {
	const posts: BlogPost[] = await getSortedPosts();
	return (
		<>
			<title>Blog</title>
			<h1 className="text-5xl font-serif mb-10">Do People Still Blog?</h1>
			<BlogList posts={posts} />
		</>
	);
}
