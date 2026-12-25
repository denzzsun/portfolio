import { useEffect, useRef } from 'react'

// Drifting clouds. lattice/grain/billow come from glsl-studies by Gökay Aydoğan (MIT),
// volumes/lib/00_common.glsl. Shaded in 2D here so it stays cheap on phones.
const frag = `#version 300 es
precision highp float;
precision highp int;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uTop;
uniform vec3 uBottom;
uniform vec3 uCloud;
uniform vec3 uCloudShade;
uniform float uNight;
out vec4 o;

float lattice(vec3 cell) {
  uvec3 c = uvec3(ivec3(cell));
  uint h = c.x * 1597334677u + c.y * 3812015801u + c.z * 2798796415u;
  h = (h ^ (h >> 16u)) * 2246822519u;
  return float((h ^ (h >> 13u)) >> 8u) / 16777216.;
}

float grain(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  vec4 a = vec4(lattice(i), lattice(i + vec3(0, 1, 0)), lattice(i + vec3(0, 0, 1)), lattice(i + vec3(0, 1, 1)));
  i.x += 1.;
  vec4 b = vec4(lattice(i), lattice(i + vec3(0, 1, 0)), lattice(i + vec3(0, 0, 1)), lattice(i + vec3(0, 1, 1)));
  vec4 v = mix(a, b, f.x);
  return mix(mix(v.x, v.y, f.y), mix(v.z, v.w, f.y), f.z);
}

float billow(vec3 p) {
  return .56 * grain(p) + .29 * grain(p * 2.07 + 3.1) + .15 * grain(p * 4.19 - 2.8);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float stars(vec2 uv) {
  vec2 grid = uv * vec2(86., 48.);
  vec2 id = floor(grid);
  vec2 cell = fract(grid) - .5;
  float h = hash(id);
  float glow = smoothstep(.18, 0., length(cell));
  float twinkle = .55 + .45 * sin(uTime * 2.1 + h * 41.);
  return step(.972, h) * glow * twinkle;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = (gl_FragCoord.xy - .5 * uResolution) / max(uResolution.y, uResolution.x * .6);
  float t = uTime * .085;
  vec2 q = vec2(p.x * 1.7 + 20. + t, p.y * 3.4 + 30.);
  q += .55 * vec2(billow(vec3(q * .9, t)) - .5, billow(vec3(q * .9 + 9., t)) - .5);
  float d = billow(vec3(q, t * 1.4 + 5.));
  float lit = billow(vec3(q + vec2(.12, .22), t * 1.4 + 5.));
  float cloud = smoothstep(.44, .72, d);
  vec3 sky = mix(uBottom, uTop, smoothstep(0., 1., uv.y));
  vec3 white = mix(uCloudShade, uCloud, clamp((lit - d) * 2.6 + .35, 0., 1.));
  vec3 col = mix(sky, white, cloud * .93);
  col += uNight * stars(uv) * smoothstep(.08, .42, uv.y) * (1. - cloud * .72) * vec3(.88, .93, 1.) * .9;
  o = vec4(col, 1.);
}`

const vert = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2. - 1., 0, 1.);
}`

type Rgb = [number, number, number]
type SkyPalette = {
  top: Rgb
  bottom: Rgb
  cloud: Rgb
  cloudShade: Rgb
  night: number
}
type SkyStop = SkyPalette & { at: number }

const stops: SkyStop[] = [
  {
    at: 0,
    top: [127, 181, 238],
    bottom: [255, 226, 200],
    cloud: [255, 246, 237],
    cloudShade: [241, 201, 196],
    night: 0,
  },
  {
    at: 0.12,
    top: [111, 176, 239],
    bottom: [217, 237, 255],
    cloud: [255, 255, 253],
    cloudShade: [215, 230, 247],
    night: 0,
  },
  {
    at: 0.34,
    top: [79, 151, 232],
    bottom: [185, 220, 255],
    cloud: [255, 255, 255],
    cloudShade: [208, 230, 251],
    night: 0,
  },
  {
    at: 0.58,
    top: [109, 143, 217],
    bottom: [255, 208, 164],
    cloud: [255, 241, 228],
    cloudShade: [238, 183, 176],
    night: 0.08,
  },
  {
    at: 0.76,
    top: [74, 93, 166],
    bottom: [233, 150, 143],
    cloud: [248, 216, 220],
    cloudShade: [197, 143, 181],
    night: 0.45,
  },
  {
    at: 0.92,
    top: [14, 26, 59],
    bottom: [43, 61, 104],
    cloud: [95, 110, 153],
    cloudShade: [57, 70, 109],
    night: 1,
  },
  {
    at: 1,
    top: [10, 20, 47],
    bottom: [35, 51, 90],
    cloud: [80, 95, 138],
    cloudShade: [47, 60, 96],
    night: 1,
  },
]

const ink: Rgb = [16, 24, 43]
const nightInk: Rgb = [246, 249, 255]

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const mix = (from: number, to: number, t: number) => from + (to - from) * t
const smoothstep = (from: number, to: number, value: number) => {
  const t = clamp01((value - from) / (to - from))
  return t * t * (3 - 2 * t)
}
const mixRgb = (from: Rgb, to: Rgb, t: number): Rgb => [
  mix(from[0], to[0], t),
  mix(from[1], to[1], t),
  mix(from[2], to[2], t),
]
const cssColor = (rgb: Rgb) =>
  `rgb(${rgb.map((channel) => Math.round(channel)).join(' ')})`

function skyPalette(progress: number): SkyPalette {
  const p = clamp01(progress)
  let index = 0
  while (index < stops.length - 2 && p > stops[index + 1].at) index += 1
  const from = stops[index]
  const to = stops[index + 1]
  const t = clamp01((p - from.at) / (to.at - from.at))
  return {
    top: mixRgb(from.top, to.top, t),
    bottom: mixRgb(from.bottom, to.bottom, t),
    cloud: mixRgb(from.cloud, to.cloud, t),
    cloudShade: mixRgb(from.cloudShade, to.cloudShade, t),
    night: mix(from.night, to.night, t),
  }
}

const scrollProgress = () => {
  const distance = document.documentElement.scrollHeight - window.innerHeight
  return distance > 0 ? clamp01(window.scrollY / distance) : 0
}

const applySkyCss = (progress: number) => {
  const palette = skyPalette(progress)
  const root = document.documentElement.style
  root.setProperty('--sky-top', cssColor(palette.top))
  root.setProperty('--sky-bottom', cssColor(palette.bottom))
  root.setProperty('--sky-cloud', cssColor(palette.cloud))
  root.setProperty('--sky-shade', cssColor(palette.cloudShade))
  root.setProperty(
    '--sky-ink',
    cssColor(mixRgb(ink, nightInk, smoothstep(0.74, 0.84, progress))),
  )
}

export function Sky() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    let raf = 0
    let idle = 0
    let stop = false
    let resize: (() => void) | undefined
    let drawStatic: (() => void) | undefined
    let cssFrame = 0

    const onCssScroll = () => {
      if (cssFrame) return
      cssFrame = requestAnimationFrame(() => {
        cssFrame = 0
        applySkyCss(scrollProgress())
      })
    }
    applySkyCss(scrollProgress())
    addEventListener('scroll', onCssScroll, { passive: true })
    addEventListener('resize', onCssScroll)

    const start = () => {
      if (stop) return
      const gl = canvas.getContext('webgl2', { antialias: false, powerPreference: 'low-power' })
      if (!gl || gl.isContextLost()) return

      const program = gl.createProgram()!
      const shaders = [
        [gl.VERTEX_SHADER, vert],
        [gl.FRAGMENT_SHADER, frag],
      ] as const
      for (const [type, source] of shaders) {
        const shader = gl.createShader(type)!
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        gl.attachShader(program, shader)
      }
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return // the painted CSS sky stays
      gl.useProgram(program)

      const uTime = gl.getUniformLocation(program, 'uTime')
      const uResolution = gl.getUniformLocation(program, 'uResolution')
      const uTop = gl.getUniformLocation(program, 'uTop')
      const uBottom = gl.getUniformLocation(program, 'uBottom')
      const uCloud = gl.getUniformLocation(program, 'uCloud')
      const uCloudShade = gl.getUniformLocation(program, 'uCloudShade')
      const uNight = gl.getUniformLocation(program, 'uNight')
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches
      const draw = (ms: number) => {
        const palette = skyPalette(scrollProgress())
        const setColor = (location: WebGLUniformLocation | null, rgb: Rgb) =>
          gl.uniform3f(location, rgb[0] / 255, rgb[1] / 255, rgb[2] / 255)
        gl.uniform1f(uTime, ms / 1000)
        setColor(uTop, palette.top)
        setColor(uBottom, palette.bottom)
        setColor(uCloud, palette.cloud)
        setColor(uCloudShade, palette.cloudShade)
        gl.uniform1f(uNight, palette.night)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      }

      resize = () => {
        const width = Math.round((canvas.clientWidth || innerWidth) / 4)
        const height = Math.round((canvas.clientHeight || innerHeight) / 4)
        if (width < 2 || height < 2) return
        if (Math.abs(canvas.width - width) < 2 && Math.abs(canvas.height - height) < 30) return
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
        gl.uniform2f(uResolution, width, height)
        draw(performance.now())
      }
      resize()
      addEventListener('resize', resize)
      canvas.style.opacity = '1'
      if (still) {
        drawStatic = () => draw(performance.now())
        addEventListener('scroll', drawStatic, { passive: true })
        return
      }

      let last = 0
      const loop = (ms: number) => {
        if (ms - last > 66) {
          last = ms
          draw(ms)
        }
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    // Wait until the page has loaded and the opening has played.
    const timer = setTimeout(() => {
      if ('requestIdleCallback' in window) idle = requestIdleCallback(start)
      else start()
    }, 1800)

    return () => {
      stop = true
      clearTimeout(timer)
      if (idle) cancelIdleCallback(idle)
      cancelAnimationFrame(raf)
      if (cssFrame) cancelAnimationFrame(cssFrame)
      if (resize) removeEventListener('resize', resize)
      if (drawStatic) removeEventListener('scroll', drawStatic)
      removeEventListener('scroll', onCssScroll)
      removeEventListener('resize', onCssScroll)
    }
  }, [])

  return (
    <div aria-hidden className="sky fixed inset-0 -z-10 h-lvh">
      <canvas ref={ref} className="size-full max-w-full opacity-0 transition-opacity duration-[1500ms]" />
    </div>
  )
}
