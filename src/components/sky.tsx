import { useEffect, useRef } from 'react'

// Drifting clouds. lattice/grain/billow come from glsl-studies by Gökay Aydoğan (MIT),
// volumes/lib/00_common.glsl. Shaded in 2D here so it stays cheap on phones.
const frag = `#version 300 es
precision highp float; precision highp int;
uniform float uTime; uniform vec2 uResolution; out vec4 o;
float lattice(vec3 cell){uvec3 c=uvec3(ivec3(cell));uint h=c.x*1597334677u+c.y*3812015801u+c.z*2798796415u;h=(h^(h>>16u))*2246822519u;return float((h^(h>>13u))>>8u)/16777216.;}
float grain(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
vec4 a=vec4(lattice(i),lattice(i+vec3(0,1,0)),lattice(i+vec3(0,0,1)),lattice(i+vec3(0,1,1)));i.x+=1.;
vec4 b=vec4(lattice(i),lattice(i+vec3(0,1,0)),lattice(i+vec3(0,0,1)),lattice(i+vec3(0,1,1)));
vec4 v=mix(a,b,f.x);return mix(mix(v.x,v.y,f.y),mix(v.z,v.w,f.y),f.z);}
float billow(vec3 p){return .56*grain(p)+.29*grain(p*2.07+3.1)+.15*grain(p*4.19-2.8);}
void main(){
  vec2 uv=gl_FragCoord.xy/uResolution; vec2 p=(gl_FragCoord.xy-.5*uResolution)/max(uResolution.y,uResolution.x*.6);
  float t=uTime*.022; vec2 q=vec2(p.x*1.7+20.+t,p.y*3.4+30.);
  q+=.55*vec2(billow(vec3(q*.9,t))-.5,billow(vec3(q*.9+9.,t))-.5);
  float d=billow(vec3(q,t*1.4+5.));
  float lit=billow(vec3(q+vec2(.12,.22),t*1.4+5.));
  float cloud=smoothstep(.44,.72,d);
  vec3 sky=mix(vec3(.745,.84,.955),vec3(.61,.745,.925),uv.y);
  vec3 white=mix(vec3(.985,.975,.96),vec3(.86,.89,.945),clamp((lit-d)*2.6+.35,0.,1.));
  o=vec4(mix(sky,white,cloud*.93),1.);
}`
const vert = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`

export function Sky() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    let raf = 0, stop = false
    const visible = new Set<Element>()
    let io: IntersectionObserver | undefined
    let resize: (() => void) | undefined
    const start = () => {
      const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' })
      if (!gl || stop) return
      const prog = gl.createProgram()!
      for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]] as const) {
        const s = gl.createShader(type)!
        gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s)
      }
      gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return // the painted CSS sky stays
      gl.useProgram(prog)
      const uT = gl.getUniformLocation(prog, 'uTime'), uR = gl.getUniformLocation(prog, 'uResolution')
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches
      const draw = (ms: number) => { gl.uniform1f(uT, ms / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3) }
      resize = () => {
        const w = Math.round(innerWidth / 4), h = Math.round(innerHeight / 4)
        if (Math.abs(canvas.width - w) < 2 && Math.abs(canvas.height - h) < 30) return
        canvas.width = w; canvas.height = h
        gl.viewport(0, 0, w, h); gl.uniform2f(uR, w, h); draw(performance.now())
      }
      resize(); addEventListener('resize', resize)
      canvas.style.opacity = '1'
      if (still) return
      let last = 0
      const loop = (ms: number) => {
        if (ms - last > 48) { last = ms; draw(ms) }
        raf = visible.size ? requestAnimationFrame(loop) : 0
      }
      io = new IntersectionObserver((es) => {
        for (const e of es) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)
        if (visible.size && !raf) raf = requestAnimationFrame(loop)
      })
      document.querySelectorAll('[data-sky]').forEach((e) => io!.observe(e))
    }
    // Wait until the page has loaded and the opening has played.
    const timer = setTimeout(() => ('requestIdleCallback' in window ? requestIdleCallback(start) : start()), 1800)
    return () => { stop = true; clearTimeout(timer); cancelAnimationFrame(raf); io?.disconnect(); if (resize) removeEventListener('resize', resize) }
  }, [])
  return <div aria-hidden className="sky fixed inset-0 -z-10 h-lvh"><canvas ref={ref} className="size-full opacity-0 transition-opacity duration-[1500ms]" /></div>
}
