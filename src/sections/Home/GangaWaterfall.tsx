import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  BufferGeometry, CatmullRomCurve3, DoubleSide, Float32BufferAttribute,
  MathUtils, Vector3, type ShaderMaterial,
} from 'three'
import { useDayNight } from './DayNightController'

type HeightAt = (x: number, z: number) => number

// Moon position measured against the normalized Shiva GLB in scene coordinates.
const MOON = new Vector3(-1.72, 6.19, -5.00)
const PRAYER = new Vector3(-0.75, 0.30, 1.65)

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float time;
  uniform float reveal;
  uniform float night;
  uniform float river;
  uniform float source;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.,0.)), f.x),
               mix(hash(i + vec2(0.,1.)), hash(i + vec2(1.,1.)), f.x), f.y);
  }
  void main() {
    float x = vUv.x;
    float distanceFromSource = mix(vUv.y, abs(vUv.y - source), river);
    float along = distanceFromSource * mix(12.0, 25.0, river) - time * mix(3.0, 1.0, river);
    float streak = noise(vec2(x * 15.0, along * 1.0));
    float fine = noise(vec2(x * 38.0 + sin(along * .8) * .28, along * 2.8));
    float ripple = sin(along * 2.7 + sin(x * 8.0 + time) * 1.2) * 0.5 + 0.5;
    float foam = smoothstep(.56, .88, streak * .65 + fine * .35);
    float banks = smoothstep(.64, .98, abs(x * 2.0 - 1.0));
    float edge = smoothstep(0.0, .10, x) * smoothstep(0.0, .10, 1.0-x);
    float glint = smoothstep(.80, .96, ripple) * smoothstep(.50, .84, fine);
    vec3 deep = mix(vec3(.09,.42,.61), vec3(.035,.19,.34), night);
    vec3 aqua = mix(vec3(.41,.79,.89), vec3(.19,.58,.77), night);
    vec3 white = mix(vec3(.94,.99,1.0), vec3(.70,.88,1.0), night);
    vec3 color = mix(deep, aqua, .30 + streak * .55);
    color = mix(color, white, max(foam * .88, banks * .60 + glint * .55));
    float alpha = reveal * edge * mix(.82 + foam * .15, .95, river);
    gl_FragColor = vec4(color, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

/** Suspended waterfall and terrain-conforming mountain stream, a single UV ribbon. */
function createCascade(heightAt: HeightAt) {
  const route = new CatmullRomCurve3([
    MOON.clone(),
    new Vector3(-1.91, 5.98, -4.78),
    new Vector3(-2.10, 5.60, -4.22),
    new Vector3(-2.13, 4.75, -3.62),
    new Vector3(-1.95, 3.90, -2.85),
    new Vector3(-1.42, heightAt(-1.42, -1.83) + .10, -1.83),
    new Vector3(-1.20, heightAt(-1.20, -1.10) + .10, -1.10),
    new Vector3(-1.45, heightAt(-1.45, -.36) + .10, -.36),
    new Vector3(-1.40, heightAt(-1.40, .37) + .10, .37),
    new Vector3(-1.02, heightAt(-1.02, 1.03) + .09, 1.03),
    PRAYER.clone(),
  ], false, 'centripetal')
  const count = 160
  const positions: number[] = [], uvs: number[] = [], indices: number[] = []
  for (let i = 0; i <= count; i++) {
    const t = i / count
    const p = route.getPointAt(t)
    const tangent = route.getTangentAt(t)
    const grounded = MathUtils.smoothstep(p.z, -2.05, -1.55)
    const normal = new Vector3(-tangent.z, 0, tangent.x)
    if (normal.lengthSq() < .0001) normal.set(1, 0, 0)
    normal.normalize()
    const width = MathUtils.lerp(.075, .22, MathUtils.smoothstep(t, 0, .85))
    for (let side = 0; side <= 8; side++) {
      const u = side / 8
      const edge = (u * 2 - 1) * width * (1 + .13 * Math.sin(t * 45))
      const q = p.clone().addScaledVector(normal, edge)
      const terrain = heightAt(q.x, q.z) + .085
      q.y = Math.max(q.y, terrain)
      q.y = MathUtils.lerp(q.y, terrain, grounded)
      positions.push(q.x, q.y, q.z)
      uvs.push(u, t)
      if (i < count && side < 8) {
        const k = i * 9 + side
        indices.push(k, k + 9, k + 1, k + 1, k + 9, k + 10)
      }
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new Float32BufferAttribute(uvs, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

/** Reuses the existing road mesh without modifying the walking path or navigation. */
function createRiver(road: BufferGeometry) {
  const geo = road.clone()
  const p = geo.getAttribute('position')
  const uvs = []
  const length = p.count / 2 - 1
  let source = 0, closest = Infinity
  for (let i = 0; i < p.count; i += 2) {
    const t = i / 2 / length
    const x = (p.getX(i) + p.getX(i+1)) / 2
    const z = (p.getZ(i) + p.getZ(i+1)) / 2
    const distance = Math.hypot(x - PRAYER.x, z - PRAYER.z)
    if (distance < closest) { closest = distance; source = t }
    uvs.push(0, t, 1, t)
    p.setY(i, p.getY(i) + .035)
    p.setY(i+1, p.getY(i+1) + .035)
  }
  geo.setAttribute('uv', new Float32BufferAttribute(uvs, 2))
  geo.computeVertexNormals()
  return { geo, source }
}

function FlowSurface({ geometry, active, river, source = 0 }: {
  geometry: BufferGeometry
  active: number
  river: boolean
  source?: number
}) {
  const material = useRef<ShaderMaterial>(null)
  const dayNight = useDayNight()
  const invalidate = useThree(s => s.invalidate)
  const uniforms = useMemo(() => ({
    time: { value: 0 }, reveal: { value: 0 }, night: { value: 0 },
    river: { value: river ? 1 : 0 }, source: { value: source },
  }), [river, source])
  const reducedMotion = useRef(false)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => { reducedMotion.current = preference.matches; invalidate() }
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [invalidate])
  useFrame((_, delta) => {
    if (!material.current) return
    const u = material.current.uniforms
    const target = MathUtils.smoothstep(active, .18, 1)
    u.reveal.value = reducedMotion.current ? target : MathUtils.damp(u.reveal.value, target, 1.8, delta)
    u.night.value = dayNight.current.night
    if (u.reveal.value > .001 && !reducedMotion.current) {
      u.time.value += Math.min(delta, .05)
      invalidate()
    } else if (Math.abs(u.reveal.value - target) > .001) invalidate()
  })
  return (
    <mesh geometry={geometry} visible={active > .18} renderOrder={4}>
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertexShader}
        fragmentShader={fragmentShader} side={DoubleSide} transparent depthWrite={false}
        polygonOffset polygonOffsetFactor={-3} />
    </mesh>
  )
}

export default function GangaWaterfall({ proximity, heightAt, road }: {
  proximity: number
  heightAt: HeightAt
  road: BufferGeometry
}) {
  const cascade = useMemo(() => createCascade(heightAt), [heightAt])
  const river = useMemo(() => createRiver(road), [road])
  useEffect(() => () => { cascade.dispose(); river.geo.dispose() }, [cascade, river])
  return (
    <group name="ganga-waterfall">
      <FlowSurface geometry={cascade} active={proximity} river={false} />
      <FlowSurface geometry={river.geo} active={proximity} river source={river.source} />
    </group>
  )
}
