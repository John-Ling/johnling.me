import { Canvas } from "@/types/hero/Canvas";
import JSZip from "jszip";

let currentFrame = 0;
let frames: string[] = [];

// downloads and unzips file containing
// frames
export async function bapple_init() {
	// if frames have already been unzipped
	if (frames[0] !== undefined) {
		return;
	}

	const zip: Response = await fetch(
		process.env.NODE_ENV === "production" ? "https://www.johnling.me/frames.zip" : "http://localhost:3000/frames.zip",
	);
	const content: Blob = await zip.blob();
	const jsZip = new JSZip();
	const file = await jsZip.loadAsync(content);
	const frameString: string = await file.file("frames.txt")!.async("string");
	frames = await frameString.split("\n");

	// return dummy canvas
	return [[]] as Canvas;
}

export function bapple_next_frame(framebuffer: string[][], width: number, height: number, skipToFrame?: number) {
	// if animation has not unzipped yet or already finished
	if (frames[currentFrame] === undefined) {
		return Array(height)
			.fill(null)
			.map(() => Array(width).fill("8"));
	}

	// Only skip to a specific frame once
	if (skipToFrame) {
		currentFrame = skipToFrame;
	}

	const frame: string = frames[currentFrame];
	for (let i = 0; i < height; i++) {
		for (let j = 0; j < width; j++) {
			framebuffer[i][j] = frame[i * width + j];
		}
	}

	currentFrame++;
	return framebuffer;
}

export function bapple_cleanup() {
	return;
}

interface LorenzPoint {
	x: number;
	y: number;
	z: number;
	char: string;
}

const sigma = 10;
const rho = 29;
const beta = 8 / 3;
const dt = 0.01;

// console.log(rho);
let lorenzPoints: LorenzPoint[] = [];
const lorenzChars = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
let tilt = 0.25;
let t = 1000;

const WARP_STEP = 0.01;
const WARP_MAX = 0.3;
const WARP_MIN = 0.2;

export function lorenz_init(width: number, height: number) {
	lorenzPoints = [{ x: 0.1, y: 0, z: 0, char: lorenzChars[lorenzChars.length - 1] }];

	for (let i = 0; i < 1000; i++) {
		render_next_lorenz_point();
	}

	return Array(height)
		.fill(null)
		.map(() => Array(width).fill(" "));
}

function render_next_lorenz_point() {
	const currentPoint = lorenzPoints.at(-1);
	if (currentPoint === undefined) {
		return;
	}

	const x = currentPoint?.x;
	const y = currentPoint?.y;
	const z = currentPoint?.z;

	const dx = sigma * (y - x) * dt;
	const dy = (x * (rho - z) - y) * dt;
	const dz = (x * y - beta * z) * dt;

	lorenzPoints.push({
		x: currentPoint.x + dx,
		y: currentPoint.y + dy,
		z: currentPoint.z + dz,
		char: lorenzChars[lorenzChars.length - 1],
	});
	t += WARP_STEP;
}

// bounds x within -19.5 and 19.5
// y within -27 and 27
// Attractor will be this many characters in dimensions

export function lorenz_next_frame(framebuffer: string[][], width: number, height: number) {
	render_next_lorenz_point();

	// Clear screen to render points again
	for (let y = 0; y < height; y++) {
		for (let x = 0; x < width; x++) {
			framebuffer[y][x] = " ";
		}
	}

	// if (lorenzPoints.length >= 3000) {
	// 	lorenzPoints.shift();
	// }

	// magic number for scaling
	// console.log(width, height)
	// const scale = (width * height) / 5396;
	const scale = 4;
	// console.log("Scale ", scale)
	lorenzPoints.forEach((point, i) => {
		const offsetX = width / 2;
		const offsetY = height / 2;
		const xp = Math.floor(point.x * scale + offsetX);
		const yp = Math.floor(-point.y * scale * tilt + offsetY);

		if (xp >= 0 && xp < width && yp >= 0 && yp < height) {
			const renderChar = lorenzChars[Math.floor((i / lorenzPoints.length) * lorenzChars.length)];
			framebuffer[yp][xp] = renderChar;
		}
	});

	// tilt = WARP_MIN + (WARP_MAX - WARP_MIN) * ((Math.sin(t) + 1) / 2)
	return framebuffer;
}

export function lorenz_cleanup() {
	lorenzPoints = [];
	return;
}
