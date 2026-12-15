import { Project } from "@/types/projects/project";

export const projects: Project[] = [
	{
		title: "Internship Project: Workflow Builder",
		shortDescription: "n8n-like app for automating 3D data operations",
		description: `During Summer in 2025, I worked at a 3D scanning startup named Skand where I was involved in the development of a workflow builder intended to be used for automating spatial data workflows. Worked with hexagonal architecture and GraphQL for the first time along with a significantly more advanced codebase. I worked on both the frontend and backend, liaising with two other engineers to ensure everything was as expected.

    Alongside technical work, I read up on project management via books like Shape Up and used it to better plan out my project. We tested the builder by creating a workflow to triage incoming bugs from Linear then dispatch a fix using Claude code. Last time I met my supervisor, the builder had been properly integrated as a production feature.
    `,
		imageFolder: "internship-3",
		sourceURL: null,
		sourceLabel: null,
		tags: ["GraphQL", "React", "Koa", "AWS", "MongoDB", "Tailwind", "Hatchet"],
	},
	{
		title: "Open Source Contribution: TablissNG Trello Widget",
		shortDescription: "Reimplementing Trello in a browser extension",
		description: `For me, Trello takes 5 seconds to open which I felt was too much time wasted just to remind myself of what I need to do that day. In my opinion, that data should be loaded near instantly and easily accessible. I forked an open-source widget extension named TablissNG and created a widget that allowed users to authenticate with Trello then view and alter their boards, lists and cards.	

		I made some fun things in the process such as a zero-dependency drag-and-drop system and a generic authentication hook that future contributors to use for 3rd party integrations; I've overall found it a good practice in gracefully handling errors, optimistic UI updates and other UX stuff. After getting my PR merged, I've since become its maintainer and I've been adding new features and tweaks ever since.`,
		sourceURL: "https://chromewebstore.google.com/detail/tablissng/dlaogejjiafeobgofajdlkkhjlignalk",
		sourceLabel: "Try it out",
		imageFolder: "trello",
		tags: ["React", "Sass", "Zustand"],
	},
	{
		title: "Committee Work: connect3",
		shortDescription: "Agentic platform to help students find connection at university",
		description: `In 2025, I did volunteer work with the Data Science club at my university to launch and maintain a platform that helps students find friends, events and clubs by aggregating information and allowing them to search via LLMs. My work was designing both the event aggregation system and implementing the events page UI, frequently communicating with designers and the project's lead. I learned a lot about interpersonal skills and working efficiently with others.
    `,
		imageFolder: "connect3",
		sourceURL: "https://connect3.app/",
		sourceLabel: "Live site",
		tags: ["NextJS", "Supabase", "Tailwind", "Agentic Systems", "Figma"],
	},

	{
		title: "Internship Project: Annual Report RAG System",
		shortDescription: "RAG system for over 100 companies",
		description: `At the first company I worked at, my problem was that officers found it difficult to query specific information across multiple annual reports for companies. To solve this, my project was a building RAG web app for querying 100 large Malaysian companies along with a Python ingestion pipeline to gather and process the data.`,
		imageFolder: "internship-1",
		sourceURL: null,
		sourceLabel: null,
		tags: ["MySQL", "React", "Flask", "Langchain", "Sass"],
	},
	{
		title: "LING-UX",
		shortDescription: "Linux web terminal to showcase low-level projects",
		description: `Spent about a week building a Linux terminal in the browser to show off my C, C++ and Rust projects. On page load, the system spins up a bash instance running in Docker then connects the user using a websocket. Turns out you can expose the raw socket for a docker container and use websockets to stream data between the socket and remote client.
      Deployed using Dokploy on my VPS.
    `,
		imageFolder: "lingux",
		sourceURL: "https://terminal.johnling.me",
		sourceLabel: "Live site",
		tags: ["SocketIO", "FastAPI", "Docker", "Terraform", "React"],
	},

	{
		title: "Pseudocode Compiler",
		shortDescription: "Scratch-built, toy compiler",
		description: `Toy compiler built with C++ that translates pseudocode into Python. I rolled my own lexer, parser and code generator which was really interesting to study. I even added basic type checking.`,
		imageFolder: "compiler",
		sourceURL: "https://github.com/John-Ling/Pseudocode-Compiler",
		sourceLabel: "GitHub",
		tags: ["C++", "Make"],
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
		shortDescription: "The project that kept me sane during exams",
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
		title: "rot",
		shortDescription: "67 Programming Language",
		description: `I got bored during a club meeting so I wrote an interpreter for a Brainfuck-like language in Rust using variations of 67 as operators. I later added support for generating x86-64 assembly. I'd target LLVM IR but it deserves better than to be used in this farcical stain of a project.`,
		imageFolder: "rot",
		sourceURL: "https://github.com/John-Ling/rot",
		sourceLabel: "GitHub",
		tags: ["Rust", "Assembly"],
	},
	{
		title: "Cameraman",
		shortDescription: "Real-time tracking using OpenCV and motors",
		description: `Uses microcontrollers,  motors, OpenCV and a 3D printed case I designed to track and follow a face in real-time. Filmed by Apple to promote their distinguished schools program. 

      Initially, I used simple haarcascades initially then transitioned to using a more robust Caffe model. I also trialed Intel OpenVINO for better performance.`,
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
];
