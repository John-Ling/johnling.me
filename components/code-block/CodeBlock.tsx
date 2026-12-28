"use client"

import { isValidElement } from "react"
import hljs from "highlight.js"
import "./theme.css"

interface CodeBlockProps {
	language?: string
	filename?: string
	canCopy?: boolean
	children: React.ReactNode
}

function extractText(node: React.ReactNode): string {
	if (typeof node === "string") return node
	if (typeof node === "number") return String(node)
	if (Array.isArray(node)) return node.map(extractText).join("")
	if (isValidElement<{ children?: React.ReactNode }>(node)) {
		return extractText(node.props.children)
	}
	return ""
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function CodeBlock({ language = "plaintext", filename = "", canCopy = true, children }: CodeBlockProps) {
	const cleanCode = extractText(children).trim()
	const lineNumbers: string[] = generate_lines(cleanCode)

	function generate_lines(code: string) {
		const lineCount = code.split(/\r\n|\r|\n/).length
		return Array.from({ length: lineCount }, (_, i) => (i + 1).toString())
	}

	return (
		<div className="bg-[#161616] border-2 codeblock border-grey-light flex flex-col mb-5 mt-5">
			{filename !== "" && (
				<div className=" bg-[#161616] pt-1 pl-2">
					<p className="text-neutral font-sans p-0 m-0 text-sm leading-none">{filename}</p>
				</div>
			)}

			<div className="flex flex-row">
				{/* line numbers */}
				<div className="bg-[#161616]" aria-hidden>
					{lineNumbers.map((number: string, index) => (
						<p
							key={index}
							className="font-mono h-[15px] line-number text-sm pl-2 pr-2 select-none text-background  text-right"
						>
							{number}
						</p>
					))}
				</div>
				<pre className="bg-[#161616] pl-2 w-full overflow-y-hidden m-0">
					<code className="hljs" dangerouslySetInnerHTML={{ __html: hljs.highlight(cleanCode, { language }).value }} />
				</pre>
			</div>
		</div>
	)
}
