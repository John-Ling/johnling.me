import { getSortedPosts } from "@/lib/posts"
import type { BlogPost } from "@/types/blogs/blog_post"
import { BlogList } from "./BlogList"

export default async function BlogPage() {
	const posts: BlogPost[] = await getSortedPosts()
	return (
		<>
			<title>Blog</title>
			<h1 className="text-2xl mb-4 text-red">Blog</h1>
			<BlogList posts={posts} />
		</>
	)
}
