import { Suspense, useRef, useState, useEffect, Component } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF, useAnimations, ContactShadows, Float } from '@react-three/drei'
import * as THREE from 'three'
import AvatarFallback from './AvatarFallback.jsx'

/* ------------------------------------------------------------------ *
 * Animated 3D avatar (.glb) with a physics-style drop-in, mouse-follow,
 * and playback of any embedded animation clips (idle / wave / gesture).
 * Falls back to the photo avatar if no URL is set or the model fails.
 * ------------------------------------------------------------------ */

// Prefer an idle/loop-looking clip; otherwise just play the first one.
function pickClip(names) {
  if (!names?.length) return null
  const preferred = names.find((n) => /idle|loop|breath|stand|wave|greet|dance/i.test(n))
  return preferred || names[0]
}

// Many ripped models bundle every motion (idle→walk→run→fly→attack) into one
// long clip. For a calm hero we loop only the opening idle window. Set to null
// to play the whole clip (e.g. when the model already has a clean idle).
const IDLE_LOOP_SECONDS = 2.6

// Normalize any model to a target height, centered on x/z with feet at y=0,
// so the camera framing works regardless of the source model's scale/origin.
const TARGET_HEIGHT = 2.4
function fitScene(scene) {
  const box = new THREE.Box3().setFromObject(scene)
  const size = box.getSize(new THREE.Vector3())
  const center = box.getCenter(new THREE.Vector3())
  const scale = TARGET_HEIGHT / (size.y || 1)
  scene.scale.setScalar(scale)
  // recenter horizontally and drop feet to the ground plane
  scene.position.x = -center.x * scale
  scene.position.z = -center.z * scale
  scene.position.y = -box.min.y * scale
}

function AvatarModel({ url, onReady }) {
  const { scene, animations } = useGLTF(url)
  const group = useRef()
  const { actions, names } = useAnimations(animations, group)
  const action = useRef(null)
  const { pointer } = useThree()
  const dropped = useRef(false)
  const t = useRef(0)

  useEffect(() => {
    scene.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true
        o.receiveShadow = true
        o.frustumCulled = false
      }
    })
    fitScene(scene)
    onReady?.()
  }, [scene, onReady])

  // Play the chosen animation clip on a loop, if the model has any.
  useEffect(() => {
    const clip = pickClip(names)
    if (clip && actions[clip]) {
      action.current = actions[clip].reset().fadeIn(0.4).play()
      return () => {
        actions[clip]?.fadeOut(0.3)
        action.current = null
      }
    }
  }, [actions, names])

  useFrame((_, delta) => {
    if (!group.current) return
    t.current += delta

    // --- keep the animation inside the idle window (skip walk/run/attack) ---
    if (action.current && IDLE_LOOP_SECONDS && action.current.time > IDLE_LOOP_SECONDS) {
      action.current.time = action.current.time % IDLE_LOOP_SECONDS
    }

    // --- drop-in with a bounce (first ~1.2s) ---
    const START_Y = 4
    const REST_Y = 0
    if (!dropped.current) {
      const p = Math.min(t.current / 1.2, 1)
      // ease-out-bounce
      const n1 = 7.5625
      const d1 = 2.75
      let b
      if (p < 1 / d1) b = n1 * p * p
      else if (p < 2 / d1) b = n1 * (p - 1.5 / d1) ** 2 + 0.75
      else if (p < 2.5 / d1) b = n1 * (p - 2.25 / d1) ** 2 + 0.9375
      else b = n1 * (p - 2.625 / d1) ** 2 + 0.984375
      group.current.position.y = START_Y + (REST_Y - START_Y) * b
      if (p >= 1) dropped.current = true
    } else if (!names?.length) {
      // no baked animation → gentle breathing bob so it still feels alive
      group.current.position.y = REST_Y + Math.sin(t.current * 1.4) * 0.015
    }

    // --- look toward the cursor (subtle) ---
    const targetRotY = pointer.x * 0.5
    const targetRotX = -pointer.y * 0.18
    group.current.rotation.y += (targetRotY - group.current.rotation.y) * 0.06
    group.current.rotation.x += (targetRotX - group.current.rotation.x) * 0.06
  })

  return (
    <group ref={group}>
      <primitive object={scene} />
    </group>
  )
}

function Scene({ url, onReady }) {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 6, 4]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-4, 2, -2]} intensity={0.5} color="#00d4aa" />
      <pointLight position={[0, 2.4, 1.5]} intensity={0.6} color="#e8c372" />

      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.25}>
        <Suspense fallback={null}>
          <AvatarModel url={url} onReady={onReady} />
        </Suspense>
      </Float>

      <ContactShadows position={[0, -0.02, 0]} opacity={0.45} scale={6} blur={2.6} far={3} color="#02060d" />
    </>
  )
}

/** Catches GLTF load / render errors and shows the photo fallback instead. */
class CanvasBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(err) {
    console.warn('Avatar3D failed, using photo fallback:', err?.message)
  }
  render() {
    return this.state.failed ? <AvatarFallback /> : this.props.children
  }
}

export default function Avatar3D({ url }) {
  const [loaded, setLoaded] = useState(false)

  // No avatar configured → just use the photo (which has its own drop-in).
  if (!url) return <AvatarFallback />

  return (
    <CanvasBoundary>
      <div className="relative h-full w-full">
        {/* photo placeholder shown until the model reports ready */}
        {!loaded && (
          <div className="absolute inset-0">
            <AvatarFallback />
          </div>
        )}
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 1.55, 7], fov: 30, near: 0.1, far: 100 }}
          gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
          onCreated={({ camera }) => camera.lookAt(0, 1.25, 0)}
          style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.6s ease' }}
        >
          <Scene url={url} onReady={() => setLoaded(true)} />
        </Canvas>
      </div>
    </CanvasBoundary>
  )
}

// Preload helper so the model starts fetching early when a URL exists.
export function preloadAvatar(url) {
  if (url) useGLTF.preload(url)
}
