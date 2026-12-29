/**
 * Kuda menghadap kiri. Gambar anatomi pada kanvas kecil dengan satu piksel per
 * karakter, lalu petakan intensitasnya ke karakter ASCII dan warna di layar.
 */
const WIDTH = 300
const HEIGHT = 150
const COLS = 100
const ROWS = 38
const CYCLE_SECONDS = 0.7
const TAU = Math.PI * 2

type Point = [x: number, y: number]
type Pose = Point[]
type Context = CanvasRenderingContext2D

// Posisi sendi dalam satu putaran, dari pangkal ke ujung kuku. Saat menapak,
// kuku bergeser 24 unit per pose, sama dengan kecepatan tanah.
const FRONT: Pose[] = [
	[
		[104, 83],
		[77, 97],
		[53, 112],
		[42, 119]
	],
	[
		[106, 85],
		[87, 105],
		[72, 128],
		[64, 137]
	],
	[
		[108, 86],
		[100, 108],
		[96, 129],
		[88, 137]
	],
	[
		[111, 87],
		[115, 108],
		[120, 129],
		[112, 137]
	],
	[
		[115, 85],
		[127, 105],
		[141, 124],
		[136, 136]
	],
	[
		[114, 84],
		[120, 104],
		[143, 105],
		[148, 116]
	],
	[
		[108, 83],
		[102, 104],
		[127, 100],
		[135, 106]
	],
	[
		[101, 82],
		[82, 97],
		[105, 108],
		[115, 109]
	],
	[
		[96, 80],
		[71, 84],
		[86, 104],
		[96, 105]
	],
	[
		[98, 80],
		[69, 84],
		[63, 107],
		[69, 116]
	]
]

const HIND: Pose[] = [
	[
		[191, 89],
		[215, 104],
		[233, 127],
		[226, 137]
	],
	[
		[196, 85],
		[221, 100],
		[241, 113],
		[249, 122]
	],
	[
		[191, 83],
		[215, 96],
		[238, 97],
		[249, 103]
	],
	[
		[182, 84],
		[207, 97],
		[229, 93],
		[239, 95]
	],
	[
		[171, 86],
		[193, 101],
		[207, 115],
		[217, 116]
	],
	[
		[164, 83],
		[180, 102],
		[178, 123],
		[188, 127]
	],
	[
		[162, 80],
		[174, 103],
		[152, 117],
		[156, 127]
	],
	[
		[165, 83],
		[179, 105],
		[161, 128],
		[154, 137]
	],
	[
		[174, 87],
		[192, 109],
		[186, 129],
		[178, 137]
	],
	[
		[183, 89],
		[204, 108],
		[209, 128],
		[202, 137]
	]
]

// Interpolasi Catmull-Rom melintasi sambungan akhir dan awal siklus.
function stride(poses: Pose[], phase: number): Pose {
	const frame = phase * poses.length
	const index = Math.floor(frame)
	const t = frame - index
	const at = (offset: number) => poses[(index + offset + poses.length) % poses.length]
	const curve = (a: number, b: number, c: number, d: number) =>
		b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)))

	return at(0).map(([x, y], i) => {
		const a = at(-1)[i]
		const c = at(1)[i]
		const d = at(2)[i]
		return [curve(a[0], x, c[0], d[0]), curve(a[1], y, c[1], d[1])]
	})
}

function shape(ctx: Context, tone: number, path: string) {
	ctx.fillStyle = `rgb(${tone} ${tone} ${tone})`
	ctx.fill(new Path2D(path))
}

// Ruas meruncing dengan sendi membulat dan kuku rata di ujung.
function segment(ctx: Context, a: Point, b: Point, start: number, end: number, tone: number) {
	const dx = b[0] - a[0]
	const dy = b[1] - a[1]
	const length = Math.hypot(dx, dy)
	ctx.save()
	ctx.translate(...a)
	ctx.rotate(Math.atan2(dy, dx))
	ctx.fillStyle = `rgb(${tone} ${tone} ${tone})`
	ctx.beginPath()
	ctx.arc(0, 0, start, Math.PI / 2, 1.5 * Math.PI)
	ctx.lineTo(length, -end)
	ctx.arc(length, 0, end, -Math.PI / 2, Math.PI / 2)
	ctx.fill()
	ctx.restore()
}

function leg(ctx: Context, poses: Pose[], phase: number, lift: number, far: boolean) {
	const hind = poses === HIND
	const [upper, knee, ankle, hoof] = stride(poses, phase)
	const root: Point = hind ? [191, 68 + lift] : [99, 70 + lift]
	upper[1] += lift
	knee[1] += lift * 0.45
	const light = far ? 169 : 234
	segment(ctx, root, upper, hind ? 15 : 12, hind ? 10 : 8, light - 30)
	segment(ctx, upper, knee, hind ? 8 : 7, 3.9, light)
	segment(ctx, knee, ankle, 3.5, 3.1, light - 6)
	segment(ctx, ankle, hoof, 2.9, 3.8, light - 25)
	segment(ctx, hoof, [hoof[0] + 3, hoof[1]], 3, 2.5, light)
}

// Leher melengkung, rahang, telinga, pelipis dan lubang hidung.
function head(ctx: Context, wave: number) {
	ctx.save()
	ctx.translate(105, 62)
	ctx.rotate(0.045 * Math.sin(wave - 0.8))
	ctx.translate(-105, -62)
	shape(ctx, 170, 'M65 29 Q52 25 44 39 L54 35 48 42 69 34Z M64 26 L58 10 Q68 13 71 26Z')
	shape(
		ctx,
		232,
		'M68 26 L76 9 Q80 15 75 23 Q96 19 124 51 L104 80 83 74 Q84 53 72 44 Q69 51 58 50 L46 60 Q41 64 34 56 L34 51 44 42 55 28 Q59 22 68 26Z'
	)
	shape(ctx, 118, 'M76 26 Q100 30 116 58 L104 64 Q101 42 76 26 M81 35 Q91 45 89 58 L74 45Z')
	shape(ctx, 70, 'M69 30 Q83 38 70 46 L60 45 Q74 43 69 30 M40 55 L55 48 46 55Z')
	shape(ctx, 255, 'M36 51 L55 28 63 26 55 35Z M79 42 Q98 54 90 72Z')
	shape(ctx, 0, 'M53 34 L66 30 60 38 54 37Z M36 52 L43 49 41 55Z')
	shape(ctx, 255, 'M55 34 L61 33 57 36Z')
	ctx.restore()
}

function torso(ctx: Context) {
	shape(
		ctx,
		206,
		'M100 46 Q111 43 127 49 Q151 58 176 49 C197 42 217 55 211 76 L200 86 193 89 Q178 77 157 87 Q135 98 111 91 Q81 92 84 69Z'
	)
	// Lesung bahu, rusuk, dan paha membentuk bidang terang dan bayangan.
	shape(
		ctx,
		114,
		'M110 85 Q129 73 117 52 Q130 55 145 55 L125 60 Q133 73 119 82 Q147 91 167 74 Q169 57 188 52 Q175 65 178 85 L162 85 Q136 100 110 85Z'
	)
	shape(
		ctx,
		245,
		'M84 71 Q93 47 111 49 Q95 56 95 79 L103 89 Q84 87 84 71 M116 48 Q138 55 170 51 Q142 62 116 48 M174 70 Q187 40 206 58 Q187 55 174 70Z M204 61 Q218 74 196 88 Q207 73 204 61Z'
	)
	shape(ctx, 153, 'M92 77 Q111 72 111 56 Q119 78 101 85Z M178 83 Q200 72 204 60 Q207 75 194 88Z')
	shape(ctx, 222, 'M127 64 Q145 64 164 58 L153 72 Q137 85 124 77Z M102 81 Q112 80 116 61 Q124 80 102 81Z')
}

function hair(ctx: Context, wave: number) {
	for (let i = 0; i < 6; i++) {
		const x = 77 + i * 7
		const y = 26 + i * i * 0.87
		const tip = y - 6 + 7 * Math.sin(wave - i)
		const end = x + 43 + (i % 3) * 8
		shape(
			ctx,
			i % 2 ? 142 : 234,
			`M${x} ${y} q13 -13 26 -8 Q${end - 9} ${y - 3} ${end} ${tip} Q${x + 24} ${y + 5} ${x} ${y + 7}Z`
		)
	}
	for (let i = 0; i < 5; i++) {
		const y = 55 + i * 3
		const crest = y - 13 + 6 * Math.sin(wave - i * 0.6)
		const tip = y + i * 3.8 + 8 * Math.sin(wave - 2 - i * 0.7)
		const end = 276 - (i % 3) * 9
		shape(
			ctx,
			i % 2 ? 143 : 232,
			`M200 58 C231 ${crest} 242 ${tip + 3} ${end} ${tip} C249 ${tip + 10} 226 ${crest + 14} 204 66Z`
		)
	}
}

function silhouette(ctx: Context, phase: number) {
	const wave = TAU * phase
	const lift = 3 * Math.cos(wave - 0.3) + 1
	const tilt = 0.04 * Math.sin(wave + 0.5)
	const front = lift - 50 * tilt
	const hind = lift + 42 * tilt
	ctx.clearRect(0, 0, WIDTH, HEIGHT)
	leg(ctx, HIND, phase + 0.14, hind, true)
	leg(ctx, FRONT, phase + 0.14, front, true)
	leg(ctx, HIND, phase, hind, false)
	leg(ctx, FRONT, phase, front, false)
	ctx.save()
	ctx.translate(150, 70 + lift)
	ctx.rotate(tilt)
	ctx.translate(-150, -70)
	hair(ctx, wave)
	head(ctx, wave)
	torso(ctx)
	ctx.restore()
}

// Karakter yang semakin rapat untuk daerah yang lebih terang.
const GLYPHS = ' .:-~=+ox*X8%#W@'
const COLORS = ['#291647', '#503492', '#7b4dd1', '#9561f9', '#b386ff', '#d2acff', '#eedbff', '#ffffff']

function wind(ctx: Context, phase: number) {
	for (let i = 0; i < 35; i++) {
		const y = 17 + ((i * 47) % 111)
		const x = ((i * 83 + phase * 320) % 320) - 20
		const length = 4 + ((i * 67) % 39)
		ctx.fillStyle = i % 3 ? '#a074ff24' : '#d9acff47'
		ctx.fillRect(x, y, length, 0.8)
		ctx.fillRect(x + length + 3, y, 2, 0.8)
	}
	for (let i = 0; i < 54; i++) {
		const progress = ((i * 41) / 240 + phase) % 1
		const x = 30 + progress * 240
		ctx.globalAlpha = Math.sin(Math.PI * progress)
		const y = 142 - (i % 5) ** 2 * Math.sin(Math.PI * ((phase + i * 0.31) % 1))
		ctx.fillStyle = i % 4 ? '#a074ff77' : '#f2dcffcc'
		ctx.fillRect(x, y, i % 3 ? 1.4 : 4, 1.2)
	}
	ctx.globalAlpha = 1
}

let raster: Context | null = null

export function drawHorse(ctx: Context, width: number, height: number, time: number) {
	ctx.clearRect(0, 0, width, height)
	const scale = Math.min(width / WIDTH, height / HEIGHT)
	if (!scale) return
	if (!raster) {
		const buffer = document.createElement('canvas')
		buffer.width = COLS
		buffer.height = ROWS
		raster = buffer.getContext('2d', { willReadFrequently: true })
		if (!raster) return
		raster.scale(COLS / WIDTH, ROWS / HEIGHT)
	}

	const phase = (time / CYCLE_SECONDS) % 1
	silhouette(raster, phase)
	const pixels = raster.getImageData(0, 0, COLS, ROWS).data
	ctx.save()
	ctx.translate((width - WIDTH * scale) / 2, (height - HEIGHT * scale) / 2)
	ctx.scale(scale, scale)
	wind(ctx, phase)
	ctx.font = 'bold 5px Menlo, monospace'
	ctx.textBaseline = 'middle'
	ctx.textAlign = 'center'
	for (let i = 0; i < COLS * ROWS; i++) {
		const value = (pixels[i * 4] * pixels[i * 4 + 3]) / 255
		const tone = Math.round((value / 255) * (GLYPHS.length - 1))
		if (!tone) continue
		const x = ((i % COLS) + 0.5) * (WIDTH / COLS)
		const y = (Math.floor(i / COLS) + 0.5) * (HEIGHT / ROWS)
		ctx.fillStyle = COLORS[tone >> 1]
		const hatch = tone > 8 && (i + Math.floor(i / COLS) * 2) % 5 === 0
		ctx.fillText(GLYPHS[hatch ? tone - 2 : tone], x, y)
	}
	ctx.restore()
}
