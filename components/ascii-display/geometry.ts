// Shared glyph geometry for the ascii display: a monospace cell rendered at
// `fontSize` rem. Kept in one place so the framebuffer sizing (Hero) and the
// canvas rendering (AsciiDisplay) can't drift.

export function charWidthPx(fontSize: number) {
	return fontSize * 16 * 0.6 // 16 = 1rem; 0.6 = monospace aspect ratio
}

export function charHeightPx(fontSize: number) {
	return fontSize * 16 + 3 // 16 = 1rem; +3 = line spacing
}
