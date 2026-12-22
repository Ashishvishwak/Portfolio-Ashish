import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// Simplified real-world continent polygons [lon, lat] for crisp hex-tiled landmasses
const LAND_POLYGONS = [
  // Africa
  [[-17,15],[-16,21],[-13,28],[-6,36],[10,37],[12,33],[25,32],[33,31],[39,21],[43,12],[51,12],[49,4],[41,-2],[40,-11],[35,-20],[33,-26],[28,-33],[18,-35],[15,-26],[12,-16],[12,-6],[9,4],[2,6],[-8,4],[-14,9]],
  // Madagascar
  [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
  // Europe (continental)
  [[-9,37],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[10,58],[5,61],[12,66],[20,70],[29,71],[32,68],[28,60],[22,55],[14,54],[10,48],[18,45],[23,40],[29,41],[38,45],[42,42],[48,45],[55,52],[60,60],[58,68],[40,66],[30,60],[25,45],[16,38],[12,42],[7,44],[3,43],[-2,36]],
  // Great Britain & Ireland
  [[-6,50],[-5,54],[-6,58],[-2,58],[0,53],[2,52],[-1,50]],
  [[-10,52],[-9,55],[-6,55],[-6,52]],
  // Asia
  [[27,41],[36,37],[35,31],[40,21],[45,13],[55,17],[60,25],[67,24],[72,20],[77,8],[81,15],[88,22],[92,20],[98,16],[100,8],[104,1],[105,10],[109,13],[108,21],[114,22],[121,25],[122,31],[120,37],[126,38],[129,35],[130,42],[136,45],[141,53],[140,60],[162,60],[175,66],[170,70],[135,72],[105,76],[85,73],[68,70],[60,68],[58,58],[50,47],[42,42],[38,45]],
  // Japan
  [[130,31],[131,34],[136,35],[141,38],[145,44],[141,45],[139,39],[134,34]],
  // Indonesia / SE Asia islands
  [[95,5],[105,-6],[114,-8],[106,-1],[98,3]],
  [[109,1],[118,6],[118,-3],[110,-3]],
  // Australia
  [[114,-22],[122,-17],[131,-12],[136,-12],[141,-17],[143,-11],[146,-18],[153,-26],[150,-37],[141,-38],[136,-35],[129,-32],[122,-34],[115,-34],[113,-26]],
  // North America
  [[-168,65],[-162,55],[-150,60],[-136,58],[-125,49],[-124,40],[-117,32],[-110,23],[-105,20],[-92,15],[-84,10],[-78,9],[-83,15],[-88,21],[-97,26],[-90,29],[-82,25],[-80,31],[-75,36],[-70,42],[-60,46],[-55,52],[-64,60],[-78,62],[-82,70],[-95,74],[-115,72],[-135,70],[-156,71]],
  // Greenland
  [[-52,60],[-42,60],[-20,70],[-18,81],[-45,83],[-68,77],[-56,68]],
  // South America
  [[-78,9],[-72,12],[-62,10],[-50,1],[-35,-6],[-38,-14],[-41,-22],[-48,-28],[-54,-34],[-62,-40],[-67,-54],[-74,-52],[-74,-42],[-71,-30],[-70,-18],[-81,-5],[-79,2]],
]

function pointInPolygon(lon, lat, poly) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1]
    const xj = poly[j][0], yj = poly[j][1]
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi
    if (intersect) inside = !inside
  }
  return inside
}

function isLand(lon, lat) {
  for (let i = 0; i < LAND_POLYGONS.length; i++) {
    if (pointInPolygon(lon, lat, LAND_POLYGONS[i])) return true
  }
  return false
}

function isHighlightedRegion(lon, lat) {
  return lon >= -11 && lon <= 12 && lat >= 49 && lat <= 62
}

export default function ThreeVoxelGlobe({ mouseOffset, scrollProgress = 0 }) {
  const containerRef = useRef(null)
  const mouseRef = useRef(mouseOffset) 
  const scrollRef = useRef(scrollProgress)
  mouseRef.current = mouseOffset
  scrollRef.current = scrollProgress

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()

    const width = container.clientWidth || 1440
    const height = container.clientHeight || 480
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100)
    // Framed so the top crest (lime-yellow UK) sits right below the scroll line and the globe sweeps off the bottom-left/right edges
    camera.position.set(0, 1.35, 6.8)
    camera.lookAt(0, -0.35, 0)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // Balanced studio lighting so white hexes pop clearly against the soft gray ocean
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.05)
    scene.add(ambientLight)

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd4d4d8, 0.85)
    hemiLight.position.set(0, 14, 0)
    scene.add(hemiLight)

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.05)
    dirLight.position.set(5, 11, 7)
    scene.add(dirLight)

    const globeGroup = new THREE.Group()
    globeGroup.position.set(0, -4.4, 0)
    const baseRotY = -1.62
    const baseRotX = 0.34
    globeGroup.rotation.set(baseRotX, baseRotY, 0)
    scene.add(globeGroup)

    // Smooth matte light-gray ocean sphere for crisp contrast with white land hexes
    const radius = 5.4
    const coreGeo = new THREE.SphereGeometry(radius, 96, 96)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xe9eaee,
      roughness: 0.92,
      metalness: 0.0,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    globeGroup.add(coreMesh)

    // Dense Fibonacci sphere sampling filtered to landmasses -> tiny hex columns
    const totalSamples = 16500
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    const whiteLand = []
    const accentLand = []

    for (let i = 0; i < totalSamples; i++) {
      const y = 1 - (i / (totalSamples - 1)) * 2
      const rAtY = Math.sqrt(1 - y * y)
      const theta = goldenAngle * i
      const x = Math.cos(theta) * rAtY
      const z = Math.sin(theta) * rAtY

      const lat = Math.asin(y) * (180 / Math.PI)
      const lon = Math.atan2(z, x) * (180 / Math.PI)

      if (!isLand(lon, lat)) continue

      if (isHighlightedRegion(lon, lat)) {
        accentLand.push({ x, y, z })
      } else {
        whiteLand.push({ x, y, z })
      }
    }

    // 6-sided hexagonal cylinder for each land tile
    const hexGeo = new THREE.CylinderGeometry(0.038, 0.038, 1, 6)
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.5,
      metalness: 0.02,
    })
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0xeafa50,
      roughness: 0.35,
      metalness: 0.02,
      emissive: 0x3b4400,
      emissiveIntensity: 0.14,
    })

    const whiteInstanced = new THREE.InstancedMesh(hexGeo, whiteMat, whiteLand.length)
    const accentInstanced = new THREE.InstancedMesh(hexGeo, accentMat, accentLand.length)

    const dummy = new THREE.Object3D()
    const up = new THREE.Vector3(0, 1, 0)
    const normal = new THREE.Vector3()

    whiteLand.forEach((p, idx) => {
      normal.set(p.x, p.y, p.z).normalize()
      const h = 0.065
      dummy.position.copy(normal).multiplyScalar(radius + h * 0.38)
      dummy.quaternion.setFromUnitVectors(up, normal)
      dummy.scale.set(1, h, 1)
      dummy.updateMatrix()
      whiteInstanced.setMatrixAt(idx, dummy.matrix)
    })

    accentLand.forEach((p, idx) => {
      normal.set(p.x, p.y, p.z).normalize()
      const h = 0.16
      dummy.position.copy(normal).multiplyScalar(radius + h * 0.44)
      dummy.quaternion.setFromUnitVectors(up, normal)
      dummy.scale.set(1.08, h, 1.08)
      dummy.updateMatrix()
      accentInstanced.setMatrixAt(idx, dummy.matrix)
    })

    whiteInstanced.instanceMatrix.needsUpdate = true
    accentInstanced.instanceMatrix.needsUpdate = true

    globeGroup.add(whiteInstanced)
    globeGroup.add(accentInstanced)

    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || 1440
      const h = container.clientHeight || 480
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)

    let rafId = 0
    let spinOffset = 0
    let tiltX = baseRotX

    const animate = () => {
      if (!reducedMotion) {
        spinOffset += 0.0012
      }
      const targetTiltX = baseRotX + mouseRef.current.y * 0.05
      const mouseSpin = mouseRef.current.x * 0.14
      tiltX += (targetTiltX - tiltX) * 0.05

      // Rise slightly on initial scroll (0..0.42), then settle/sink as it fades out
      const sp = scrollRef.current
      const riseOffset = sp <= 0.42 ? sp * 1.15 : 0.42 * 1.15 - (sp - 0.42) * 1.8
      globeGroup.position.y = -4.4 + riseOffset
      const s = Math.max(0.86, 1 + (sp <= 0.42 ? sp * 0.08 : 0.033 - (sp - 0.42) * 0.22))
      globeGroup.scale.set(s, s, s)

      globeGroup.rotation.y = baseRotY + spinOffset + mouseSpin
      globeGroup.rotation.x = tiltX

      renderer.render(scene, camera)
      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(rafId)
      coreGeo.dispose()
      coreMat.dispose()
      hexGeo.dispose()
      whiteMat.dispose()
      accentMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div className="relative w-full h-[50vh] min-h-[340px]">
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none w-full h-full"
      />
      {/* Subtle bottom feather only at the very bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#FAFAFA] to-transparent"
      />
    </div>
  )
}
