"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { Color } from "three"

export interface GlobeProps {
  className?: string
  interactiveHint?: boolean
}

function createProceduralPlanetTexture(
  variant: "albedo" | "bump" | "specular"
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas")
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext("2d")

  if (ctx) {
    if (variant === "albedo") {
      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height)
      grad.addColorStop(0, "#0b1528")
      grad.addColorStop(0.5, "#132a4a")
      grad.addColorStop(1, "#0b1528")
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Subtle latitude/longitude grid lines
      ctx.strokeStyle = "rgba(58, 134, 255, 0.22)"
      ctx.lineWidth = 1
      for (let x = 0; x < canvas.width; x += 64) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = 0; y < canvas.height; y += 64) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // Procedural landmass / data clusters
      const seedNodes = [
        [210, 160, 95],
        [290, 290, 70],
        [510, 150, 110],
        [560, 270, 85],
        [760, 180, 105],
        [830, 330, 65],
      ]
      seedNodes.forEach(([cx, cy, r]) => {
        const rad = ctx.createRadialGradient(cx, cy, 4, cx, cy, r)
        rad.addColorStop(0, "rgba(59, 130, 246, 0.75)")
        rad.addColorStop(0.6, "rgba(37, 99, 235, 0.35)")
        rad.addColorStop(1, "rgba(15, 23, 42, 0)")
        ctx.fillStyle = rad
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.fill()
      })
    } else if (variant === "bump") {
      ctx.fillStyle = "#808080"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = "#b0b0b0"
      for (let i = 0; i < 180; i++) {
        const x = (i * 73) % canvas.width
        const y = (i * 41) % canvas.height
        ctx.fillRect(x, y, 18, 10)
      }
    } else {
      ctx.fillStyle = "#303030"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
  }

  const texture = new THREE.CanvasTexture(canvas)
  if (variant === "albedo") {
    texture.colorSpace = THREE.SRGBColorSpace
  }
  texture.needsUpdate = true
  return texture
}

export default function Globe({
  className = "fixed top-0 left-0 w-full h-full z-0",
  interactiveHint = true,
}: GlobeProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [, setIsHighResLoaded] = useState(false)
  const [showHint, setShowHint] = useState(interactiveHint)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement("canvas")
        const gl = probeCanvas.getContext("webgl2") || probeCanvas.getContext("webgl")
        if (!gl) return true
        const ext = gl.getExtension("WEBGL_debug_renderer_info")
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER
        const gpu = String(gl.getParameter(param))
        gl.getExtension("WEBGL_lose_context")?.loseContext()
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu)
      } catch {
        return true
      }
    })()

    const getWidth = () => container.clientWidth || window.innerWidth
    const getHeight = () => container.clientHeight || window.innerHeight

    // Create scene, camera, and renderer
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      75,
      getWidth() / Math.max(getHeight(), 1),
      0.1,
      1000
    )
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: "high-performance",
    })
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    renderer.setSize(getWidth(), getHeight())
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Create a starfield
    const starsGeometry = new THREE.BufferGeometry()
    const starsCount = isSoftwareGl ? 2500 : 10000
    const positions = new Float32Array(starsCount * 3)
    for (let i = 0; i < starsCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2000
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2000
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2000
    }
    starsGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.7,
      sizeAttenuation: true,
    })
    const stars = new THREE.Points(starsGeometry, starsMaterial)
    scene.add(stars)

    // Create an atmospheric glow using a custom shader
    const atmosphereVertexShader = `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `
    const atmosphereFragmentShader = `
     uniform vec3 glowColor;
     varying vec3 vNormal;
     void main() {
       float intensity = pow(0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
       gl_FragColor = vec4(glowColor, 1.0) * intensity;
     }
   `
    const atmosphereGeometry = new THREE.SphereGeometry(5.2, 32, 32)
    const atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      uniforms: {
        glowColor: { value: new Color(0x3a86ff) },
      },
    })
    const atmosphereMesh = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial)
    scene.add(atmosphereMesh)

    // Create wireframe globe
    const wireframeGeometry = new THREE.SphereGeometry(5, 32, 32)
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x3a86ff,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    })
    const wireframeGlobe = new THREE.Mesh(wireframeGeometry, wireframeMaterial)
    scene.add(wireframeGlobe)

    // Create solid globe (initially invisible)
    const solidGeometry = new THREE.SphereGeometry(4.9, 48, 48)
    const solidMaterial = new THREE.MeshPhongMaterial({
      color: 0x1a237e,
      transparent: true,
      opacity: 0,
    })
    const solidGlobe = new THREE.Mesh(solidGeometry, solidMaterial)
    scene.add(solidGlobe)

    // Add ambient & hemisphere light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.6)
    scene.add(hemiLight)

    // Add point light
    const pointLight = new THREE.PointLight(0xffffff, 1)
    pointLight.position.set(10, 10, 10)
    scene.add(pointLight)

    camera.position.z = 10

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = !isSoftwareGl
    controls.dampingFactor = 0.05
    controls.rotateSpeed = 0.5
    controls.enableZoom = false

    const colors = [
      new Color(0x3a86ff), // Blue
      new Color(0x8338ec), // Purple
      new Color(0xff006e), // Pink
      new Color(0xfb5607), // Orange
      new Color(0xffbe0b), // Yellow
    ]
    let colorIndex = 0
    let nextColorIndex = 1
    let colorT = 0
    const colorTransitionSpeed = 0.005

    const scratchColor = new Color()
    const lerpColor = (a: Color, b: Color, t: number) => {
      scratchColor.r = a.r + (b.r - a.r) * t
      scratchColor.g = a.g + (b.g - a.g) * t
      scratchColor.b = a.b + (b.b - a.b) * t
      return scratchColor
    }

    let animationId = 0
    let disposed = false

    function afterDraw(cb: () => void) {
      if (disposed) return
      const gl = renderer.getContext() as WebGL2RenderingContext
      if (gl && typeof gl.fenceSync === "function") {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
        gl.flush()
        const poll = () => {
          if (disposed) return
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS)
          if (state === gl.UNSIGNALED) {
            animationId = window.setTimeout(poll, 5)
          } else {
            if (sync) gl.deleteSync(sync)
            animationId = window.setTimeout(cb, 80)
          }
        }
        animationId = window.setTimeout(poll, 5)
      } else {
        animationId = window.setTimeout(cb, 80)
      }
    }

    const animate = () => {
      if (disposed) return

      // Color transition logic
      colorT += colorTransitionSpeed
      if (colorT >= 1) {
        colorT = 0
        colorIndex = nextColorIndex
        nextColorIndex = (nextColorIndex + 1) % colors.length
      }

      const currentColor = lerpColor(colors[colorIndex], colors[nextColorIndex], colorT)

      // Update materials with new color
      if (wireframeGlobe.material instanceof THREE.MeshBasicMaterial) {
        wireframeGlobe.material.color.copy(currentColor)
      }
      if (solidGlobe.material instanceof THREE.MeshPhongMaterial) {
        solidGlobe.material.color.copy(currentColor)
      }
      if (atmosphereMesh.material instanceof THREE.ShaderMaterial) {
        atmosphereMesh.material.uniforms.glowColor.value.copy(currentColor)
      }

      // Rotate the globes, atmosphere, and starfield for dynamic effect
      wireframeGlobe.rotation.y += 0.002
      solidGlobe.rotation.y += 0.002
      atmosphereMesh.rotation.y += 0.001
      stars.rotation.y += 0.0002
      controls.update()
      renderer.render(scene, camera)

      if (isSoftwareGl) {
        afterDraw(animate)
      } else {
        animationId = requestAnimationFrame(animate)
      }
    }
    animate()

    // Load high-resolution procedural textures (zero 404 guarantee)
    const texture = createProceduralPlanetTexture("albedo")
    const bumpMap = createProceduralPlanetTexture("bump")
    const specularMap = createProceduralPlanetTexture("specular")

    const highResMaterial = new THREE.MeshPhongMaterial({
      map: texture,
      bumpMap: bumpMap,
      bumpScale: 0.05,
      specularMap: specularMap,
      specular: new THREE.Color("grey"),
      transparent: true,
      opacity: 0.35,
    })

    solidGlobe.material.dispose()
    solidGlobe.material = highResMaterial
    setIsHighResLoaded(true)

    const handleResize = () => {
      if (!container) return
      const w = getWidth()
      const h = Math.max(getHeight(), 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener("resize", handleResize)

    const hintTimer = window.setTimeout(() => {
      setShowHint(false)
    }, 3000)

    return () => {
      disposed = true
      window.removeEventListener("resize", handleResize)
      cancelAnimationFrame(animationId)
      clearTimeout(animationId)
      clearTimeout(hintTimer)
      controls.dispose()
      starsGeometry.dispose()
      starsMaterial.dispose()
      atmosphereGeometry.dispose()
      atmosphereMaterial.dispose()
      wireframeGeometry.dispose()
      wireframeMaterial.dispose()
      solidGeometry.dispose()
      highResMaterial.dispose()
      texture.dispose()
      bumpMap.dispose()
      specularMap.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div ref={mountRef} className={className} data-testid="three-globe-orb">
      {interactiveHint && showHint && (
        <div className="absolute bottom-4 right-4 bg-black/60 text-white text-xs font-mono px-3 py-1.5 rounded-lg transition-opacity duration-500 opacity-85 hover:opacity-100 pointer-events-none">
          Drag to explore 3D Orb
        </div>
      )}
    </div>
  )
}
