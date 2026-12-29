import { Project } from "@/types/projects/project"

export const projects: Project[] = [
	{
		title: "Internship Work: Workflow Builder",
		shortDescription: "n8n-like app for automating 3D data operations",
		description: `During Summer in 2025, I worked at a 3D scanning startup named Skand where I was involved in the development of a workflow builder intended to be used for automating repetitive workflows in the app. I primarily worked in improving the UX of the frontend and adding new backend features such as a data mapping system and evaluator.
		 Worked with hexagonal architecture and GraphQL for the first time along with a significantly more advanced codebase. 

    Alongside technical work, I read up on project management via books like Shape Up and used it to better plan out my project. We tested the builder by creating a workflow to triage incoming bugs from Linear then dispatch a fix using Claude code. Last time I met my supervisor, the builder had been properly integrated as a production feature.
    `,
		imageFolder: "internship-3",
		sourceURL: null,
		sourceLabel: null,
		tags: ["Koa", "React", "Jotai", "AWS", "MongoDB", "GraphQL", "Tailwind", "Hatchet"],
	},
	{
		title: "Open Source: TablissNG Trello Widget",
		shortDescription: "Reimplementing Trello in a browser extension",
		description: `For me, Trello takes 5 seconds to open which I felt was too much time wasted just to remind myself of what I need to do that day. In my opinion, that data should be loaded near instantly and easily accessible. I forked an open-source widget extension named TablissNG and created a widget that allowed users to authenticate with Trello then view and alter their boards, lists and cards.	

		I made some fun things in the process such as a zero-dependency drag-and-drop system and a generic authentication hook that future contributors to use for 3rd party integrations; I've overall found it a good practice in gracefully handling errors, optimistic UI updates and other UX stuff. After getting my PR merged, I've since become its maintainer and I've been adding new features and tweaks ever since.`,
		sourceURL: "https://chromewebstore.google.com/detail/tablissng/dlaogejjiafeobgofajdlkkhjlignalk",
		sourceLabel: "Try it out",
		imageFolder: "trello",
		tags: ["React", "Zustand", "SASS"],
	},
	{
		title: "Committee Work: connect3",
		shortDescription: "Agentic search platform for university clubs and events",
		description: `In 2025, I did volunteer work with the Data Science club at my university to launch and maintain a platform that helps students find friends, events and clubs by aggregating information and allowing them to search via LLMs. My work was designing both the event aggregation system and implementing the events page UI, frequently communicating with designers and the project's lead. I learned a lot about interpersonal skills and working efficiently with others.
    `,
		imageFolder: "connect3",
		sourceURL: "https://connect3.app/",
		sourceLabel: "Live site",
		tags: ["NextJS", "Supabase", "Tailwind", "Agentic Systems", "Figma"],
	},
	{
		title: "LING-UX",
		shortDescription: "Linux web terminal to showcase low-level projects",
		description: `
		Spent about a week building a Linux terminal in the browser to show off my C, C++ and Rust projects. On page load, the system spins up a bash instance running in Docker then connects it with the frontend. The trick here is that you can expose a Docker container's raw socket then stream data between the container and remote client via websockets.
    `,
		imageFolder: "lingux",
		sourceURL: "https://terminal.johnling.me",
		sourceLabel: "Live site",
		tags: ["SocketIO", "FastAPI", "Docker", "Terraform", "React"],
	},

	{
		title: "Pseudocode Compiler",
		shortDescription: "Toy Programming Language",
		description: `When I studied IT in my secondary school, we had to write our programs in a statically-typed, Pascal-like pseudocode. I built a compiler (more specifically a transpiler) targeting Python because I was curious about using it as an actual language. I created my own lexer, parser, code generator and type checker, all of which were really interesting to study.
	
		I also published a VSCode extension for syntax highlighting. Somehow, over 200 people have downloaded it.
		`,
		imageFolder: "compiler",
		sourceURL: "https://github.com/John-Ling/Pseudocode-Compiler",
		sourceLabel: "GitHub",
		tags: ["C++", "Make"],
	},
	{
		title: "Internship Work: Annual Report RAG System",
		shortDescription: "RAG system for over 100 companies",
		description: `At the first company I worked at, my problem was that officers found it difficult to query specific information across multiple annual reports for companies. To solve this, my project was a building RAG web app for querying 100 large Malaysian companies along with a Python ingestion pipeline to gather and process the data.`,
		imageFolder: "internship-1",
		sourceURL: null,
		sourceLabel: null,
		tags: ["MySQL", "React", "Flask", "Langchain", "Sass"],
	},
	{
		title: "ROT",
		shortDescription: "67 Programming Language",
		description: `I got bored during a club meeting so I wrote an interpreter for a Brainfuck-like language in Rust using variations of 67 as operators. I later added support for generating x86-64 assembly. 

		I'll add support for either ARM or LLVM IR in the future.`,
		imageFolder: "rot",
		sourceURL: "https://github.com/John-Ling/rot",
		sourceLabel: "GitHub",
		tags: ["Rust", "Assembly"],
	},

	{
		title: "Nixie Tube Watch",
		shortDescription: "Building circuits with old Soviet technology",
		description: `Designed my own circuitry to drive nixie tubes, wrote AVR C for the first time to optimise for speed and fix a multiplexing flickering issue. I also built my own library to interface with a DS1302 timekeeping chip for fun. Ultimately scrapped the project because the watch was too thick but I'm thinking of making a clock out of it.`,
		imageFolder: "nixie-watch",
		sourceURL: "https://github.com/John-Ling/Nixie-Watch",
		sourceLabel: "GitHub",
		tags: ["ATmega328p", "AVR C"],
	},
	{
		title: "Naive Bayes Classifier",
		shortDescription: "Project to keep me sane during exams",
		description: `My final semester exams were super stressful so when I took a break from studying I implemented and tuned a Naive Bayes classifier in Rust to identify spam emails with a 94% F1 score. The classifier is currently deployed on a simple website with web assembly hosted on AWS S3 and Cloudfront.
		`,
		imageFolder: "spam",
		sourceURL: "https://spam.johnling.me",
		sourceLabel: "Live site",
		tags: ["Rust", "AWS", "Github Actions", "HTML", "CSS", "Javascript"],
	},
	{
		title: "ramble.johnling.me",
		shortDescription: "Winning First-Year Hackathon Project",
		description: `Productivity / unintentional mental health app and winner of the "Best First Years" award at my university's biggest hackathon at my university under team "Cissa hackathon thing". Users would type, or dare I say ramble, about their busy schedules and we used Claude's API to generate a suggested timetable for them to use. 

		As one of my first React apps, the code is a little janky. A lot of prompting was needed to get the LLM to output correct JSON and I had a whole trip through deployment hell trying to ship it. It was a mess but an incredibly elucidating one.`,
		imageFolder: "ramble",
		sourceURL: "https://devpost.com/software/ramble-zhqjpk",
		sourceLabel: "Devpost",
		tags: ["Flask", "Docker", "React", "Sass", "NGINX"],
	},

	{
		title: "Cameraman",
		shortDescription: "Real-time tracking using OpenCV and motors",
		description: `Uses microcontrollers,  motors, OpenCV and a 3D printed case I designed to track and follow a face in real-time. I used simple haarcascades initially then transitioned to using a more robust Caffe model. I also trialed Intel OpenVINO for better performance.`,
		sourceURL: "https://github.com/John-Ling/Cameraman",
		sourceLabel: "GitHub",
		imageFolder: "cameraman",
		tags: ["Arduino", "Python", "OpenCV", "Caffe", "OpenVINO", "Hardware"],
	},
	{
		title: "Markov Chain Text Generator",
		shortDescription: "It's ChatGPT, but ✨dumb✨",
		description: `A program that builds an order N Markov model from a corpus and generates text with it. I hated my probability class but this topic seemed interesting so I did something with it.`,
		imageFolder: "markov",
		sourceURL: "https://github.com/John-Ling/markov-chain-text-generator",
		sourceLabel: "GitHub",
		tags: ["C", "Make"],
	},
	// {
	// 	title: "Portfolio Website",
	// 	shortDescription: "Website and technical blog",
	// 	description: `My friend was making his own portfolio with NextJS and Tailwind so naturally, I had to try one-up him. Added an ascii-based lorenz attractor and started a technical blog that has since garnered ~1.1K monthly visitors (after accounting for bot traffic)`,
	// 	imageFolder: "website-rebuild",
	// 	sourceURL: null,
	// 	sourceLabel: "No link. You're already here :)",
	// 	tags: ["NextJS", "Tailwind", "Framer Motion", "Vercel"],
	// },
]
