import type { MDXComponents } from "mdx/types";
import CodeBlock from "./components/code-block/CodeBlock";

export function useMDXComponents(components: MDXComponents): MDXComponents {
	return {
		CodeBlock,
		...components,
	};
}
