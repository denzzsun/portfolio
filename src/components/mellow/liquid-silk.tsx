import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

type LiquidSilkProps = {
  color?: string
  highlight?: string
  speed?: number
  intensity?: number
  scale?: number
  className?: string
}

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_t;
uniform vec3 u_color;
uniform vec3 u_highlight;
uniform float u_alpha;
uniform float u_scale;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 4.1);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  uv.x *= u_res.x / u_res.y;
  uv *= u_scale;
  uv.y += 0.16 * sin(uv.x * 1.7 + u_t * 1.1);

  vec2 q = vec2(
    fbm(uv * 1.4 + u_t * 0.62),
    fbm(uv * 1.4 + vec2(5.2, 1.3) - u_t * 0.54)
  );
  vec2 r = vec2(
    fbm(uv * 1.8 + 3.4 * q + vec2(1.7, 9.2) + u_t * 0.5),
    fbm(uv * 1.8 + 3.4 * q + vec2(8.3, 2.8) - u_t * 0.36)
  );
  float v = fbm(uv * 1.8 + 3.0 * r);

  float sheen = pow(smoothstep(0.24, 0.78, v), 1.7);
  float lines = 0.5 + 0.5 * sin(v * 13.0 - u_t * 2.6 + uv.x * 1.6);
  lines = smoothstep(0.32, 0.95, lines);

  float a = clamp((sheen * 0.74 + lines * sheen * 0.58) * u_alpha, 0.0, 1.0);
  vec3 col = mix(u_color, u_highlight, smoothstep(0.28, 0.8, v));
  gl_FragColor = vec4(col * a, a);
}
`

export function LiquidSilk({
  color = '10, 17, 32',
  highlight = '130, 164, 226',
  speed = 1,
  intensity = 1,
  scale = 1,
  className,
}: LiquidSilkProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' })
    if (!gl || gl.isContextLost()) return

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)
      if (!shader) return null
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader)
        return null
      }
      return shader
    }

    const vertex = compile(gl.VERTEX_SHADER, VERT)
    const fragment = compile(gl.FRAGMENT_SHADER, FRAG)
    if (!vertex || !fragment) return

    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'a_pos')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(program, 'u_res')
    const uT = gl.getUniformLocation(program, 'u_t')
    const uColor = gl.getUniformLocation(program, 'u_color')
    const uHighlight = gl.getUniformLocation(program, 'u_highlight')
    const uAlpha = gl.getUniformLocation(program, 'u_alpha')
    const uScale = gl.getUniformLocation(program, 'u_scale')

    const triplet = (value: string) => {
      const parsed = value.split(',').map((part) => parseFloat(part) / 255)
      return [parsed[0] ?? 1, parsed[1] ?? 1, parsed[2] ?? 1] as const
    }

    const cloth = triplet(color)
    const lit = triplet(highlight)
    gl.uniform3f(uColor, cloth[0], cloth[1], cloth[2])
    gl.uniform3f(uHighlight, lit[0], lit[1], lit[2])
    gl.uniform1f(uAlpha, intensity)
    gl.uniform1f(uScale, scale)

    let raf = 0
    let time = 12
    let last = 0
    let lost = false
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.round(rect.width))
      canvas.height = Math.max(1, Math.round(rect.height))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
    }

    const frame = () => {
      gl.uniform1f(uT, time)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const loop = (now: number) => {
      if (lost) return
      raf = requestAnimationFrame(loop)
      if (now - last < 1000 / 24) return
      const dt = Math.min((now - last) / 1000, 1 / 15)
      last = now
      time += dt * speed
      frame()
    }

    const onLost = (event: Event) => {
      event.preventDefault()
      lost = true
      cancelAnimationFrame(raf)
      wrapRef.current?.classList.remove('silk-live')
    }
    canvas.addEventListener('webglcontextlost', onLost)

    const observer = new ResizeObserver(() => {
      resize()
      if (reduced) frame()
    })
    observer.observe(canvas)
    resize()

    wrapRef.current?.classList.add('silk-live')
    if (reduced) {
      frame()
    } else {
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      wrapRef.current?.classList.remove('silk-live')
      canvas.removeEventListener('webglcontextlost', onLost)
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
      gl.deleteBuffer(buffer)
    }
  }, [color, highlight, speed, intensity, scale])

  const silkStyle = {
    '--silk-lo-rgb': color.replaceAll(',', ' '),
    '--silk-hi-rgb': highlight.replaceAll(',', ' '),
  } as CSSProperties

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={cn('overflow-hidden', className ?? 'relative')}
      style={silkStyle}
    >
      <div className="silk-fallback pointer-events-none absolute inset-0" />
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 size-full" />
    </div>
  )
}
