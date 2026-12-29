"use client"

import { isValidElement, useState } from "react"
import hljs from "highlight.js"
import "./theme.css"

interface CodeBlockProps {
	language?: string
	filename?: string
	canCopy?: boolean
	children: string | React.ReactNode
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

export function CodeBlock({ language = "plaintext", filename = "", canCopy = true, children }: CodeBlockProps) {
	const cleanCode = extractText(children).trim()
	const [copied, setCopied] = useState<boolean>(false)
	const [tooltipVisible, setTooltipVisible] = useState<boolean>(false)
	const lineNumbers: string[] = generate_lines(cleanCode)

	function generate_lines(code: string) {
		const lineCount = code.split(/\r\n|\r|\n/).length
		return Array.from({ length: lineCount }, (_, i) => (i + 1).toString())
	}
	const onCopy = () => {
		setCopied(true)
		navigator.clipboard.writeText(cleanCode)
		setTimeout(() => setCopied(false), 500)
		return
	}

	return (
		<div className="bg-card  codeblock flex flex-col mb-5 mt-5">
			{filename !== "" && (
				<div className=" bg-card pt-1 pl-2 pr-2 flex justify-between">
					<p className="text-foreground font-sans p-0 m-0 text-sm leading-none">{filename}</p>
					{!canCopy && (
						<>
							<div className="relative">
								<div className={`absolute bottom-6 pt-1 pb-1 pl-0 ${!tooltipVisible ? "hidden" : ""}`}>
									{copied ? "Copied" : "Copy"}
								</div>
								<p
									onMouseOver={() => setTooltipVisible(true)}
									onMouseOut={() => setTooltipVisible(false)}
									onClick={onCopy}
									className="hover:cursor-pointer text-muted-white text-sm font-header font-bold text-blue"
								>
									MOV
								</p>
							</div>
						</>
					)}
				</div>
			)}

			<div className="flex flex-row">
				{/* line numbers */}
				<div className="bg-card" aria-hidden>
					{lineNumbers.map((number: string, index) => (
						<p
							key={index}
							className="font-mono h-[15px] line-number text-sm pl-2 pr-2 select-none text-foreground text-right"
						>
							{number}
						</p>
					))}
				</div>
				<pre className="bg-card pl-2 w-full overflow-y-hidden m-0">
					<code className="hljs" dangerouslySetInnerHTML={{ __html: hljs.highlight(cleanCode, { language }).value }} />
				</pre>
			</div>
		</div>
	)
}
