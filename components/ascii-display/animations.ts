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

let horizontalPosition = 1 / 2;

export function lorenzInit(width: number, height: number, viewportSmall: boolean) {
	lorenzPoints = [{ x: 0.1, y: 0, z: 0, char: lorenzChars[lorenzChars.length - 1] }];

	horizontalPosition = viewportSmall ? 0.4 : 0.58;

	for (let i = 0; i < 1000; i++) {
		renderLorenzPoint();
	}

	return Array(height)
		.fill(null)
		.map(() => Array(width).fill(" "));
}

function renderLorenzPoint() {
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
}

export function lorenzNextFrame(framebuffer: string[][], width: number, height: number) {
	renderLorenzPoint();
	for (let y = 0; y < height; y++) {
		for (let x = 0; x < width; x++) {
			framebuffer[y][x] = " ";
		}
	}

	const scale = 4.4;
	// console.log("Scale ", scale)
	lorenzPoints.forEach((point, i) => {
		const offsetX = width / 2;
		const offsetY = height * horizontalPosition;
		const xp = Math.floor(point.x * scale + offsetX);
		const yp = Math.floor(-point.y * scale * 0.25 + offsetY);

		if (xp >= 0 && xp < width && yp >= 0 && yp < height) {
			const renderChar = lorenzChars[Math.floor((i / lorenzPoints.length) * lorenzChars.length)];
			framebuffer[yp][xp] = renderChar;
		}
	});

	// tilt = WARP_MIN + (WARP_MAX - WARP_MIN) * ((Math.sin(t) + 1) / 2)
	// t += WARP_STEP;
	return framebuffer;
}

export function lorenzCleanup() {
	lorenzPoints = [];
	return;
}
