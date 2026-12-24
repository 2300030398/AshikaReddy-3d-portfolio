import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, useAnimations, useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { PROFILE } from '../data/portfolioData';

/* -------------------------------------------------------------------------- */
/* Optional Rigged GLB Walking Avatar Loader                                  */
/* Automatically activates if a rigged model is placed at /models/ashika.glb  */
/* -------------------------------------------------------------------------- */
function RiggedGlbCharacter({ url, introProgress }) {
  const group = useRef();
  const { scene, animations } = useGLTF(url);
  const { actions, names } = useAnimations(animations, group);

  useEffect(() => {
    if (!names.length) return;
    const walkName =
      names.find((n) => /walk/i.test(n)) ||
      names.find((n) => /idle|run|stride/i.test(n)) ||
      names[0];
    const action = actions[walkName];
    if (action) {
      action.reset().fadeIn(0.4).play();
    }
    return () => {
      action?.fadeOut(0.3);
    };
  }, [actions, names]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const p = introProgress.current;
    // Walks forward from z = -5.5 toward z = 0.2 during intro
    const zPos = THREE.MathUtils.lerp(-5.2, 0.15, p);
    const xTarget = THREE.MathUtils.lerp(0, 1.85, Math.min(Math.max((p - 0.65) / 0.35, 0), 1));
    group.current.position.set(xTarget, -1.65, zPos);
    group.current.rotation.y = THREE.MathUtils.lerp(0, -0.22, p) + Math.sin(t * 0.4) * 0.04;
  });

  return (
    <group ref={group} scale={1.15}>
      <primitive object={scene} />
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Photorealistic Identity-Preserving 3D Stage Character                      */
/* Uses Ashika's REAL uploaded full-body photograph with custom lighting,     */
/* depth parallax, subtle stride entrance, breathing motion, & floor shadow.  */
/* -------------------------------------------------------------------------- */
function PhotorealisticAshikaStage({ introProgress, scrollProgress, pointerRef }) {
  const groupRef = useRef();
  const auraRef = useRef();
  const shadowRef = useRef();
  const heroMatRef = useRef();
  const texture = useTexture('/images/ashika-stage-hero.png');

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
  }, [texture]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const intro = introProgress.current;
    const scroll = scrollProgress.current;

    if (!groupRef.current) return;

    // Smooth ease-out curve for the walking-in entrance
    const walkEase = 1 - Math.pow(1 - Math.min(intro, 1), 3);

    // Subtle human stride bob during entrance (decays smoothly to gentle breathing on hero)
    const walkEnvelope = Math.max(0, 1 - Math.pow(intro, 2.4));
    const strideBob = Math.abs(Math.sin(t * 3.15)) * 0.055 * walkEnvelope;
    const strideSway = Math.sin(t * 1.575) * 0.022 * walkEnvelope;
    const breath = Math.sin(t * 1.35) * 0.018 * (1 - walkEnvelope);

    // Approach from deep stage (-3.4) to foreground hero stage (0.15)
    const introZ = THREE.MathUtils.lerp(-3.4, 0.15, walkEase);
    // Clean right-side placement so left hero text has generous breathing room
    const heroShiftX = THREE.MathUtils.lerp(0, 1.92, Math.min(Math.max((intro - 0.5) / 0.5, 0), 1));
    const scrollZ = THREE.MathUtils.lerp(0, -2.8, Math.min(scroll * 1.4, 1));
    const scrollX = THREE.MathUtils.lerp(0, 1.05, Math.min(scroll * 1.3, 1));

    groupRef.current.position.x = heroShiftX + scrollX + pointerRef.current.x * 0.12;
    groupRef.current.position.y = strideBob + breath;
    groupRef.current.position.z = introZ + scrollZ;

    // Natural facing turn responding slightly to pointer movement
    groupRef.current.rotation.y =
      THREE.MathUtils.lerp(0, -0.08, intro) +
      strideSway +
      pointerRef.current.x * 0.06;
    groupRef.current.rotation.z = strideSway * 0.35;

    // Subtle scale depth presence
    const scale = THREE.MathUtils.lerp(0.76, 1.0, walkEase);
    groupRef.current.scale.set(scale, scale, 1);

    // Stay razor-sharp on Hero; soften gracefully into atmospheric depth while reading lower sections
    if (heroMatRef.current) {
      const targetOpacity = scroll < 0.08 ? 1.0 : THREE.MathUtils.lerp(1.0, 0.14, Math.min((scroll - 0.08) / 0.22, 1));
      heroMatRef.current.opacity = THREE.MathUtils.lerp(heroMatRef.current.opacity, targetOpacity, 0.1);
    }

    if (auraRef.current) {
      auraRef.current.rotation.z = t * 0.14;
      const pulse = 0.28 + Math.sin(t * 1.6) * 0.06;
      auraRef.current.material.opacity = pulse * Math.max(0.15, 1 - scroll * 2.2);
    }

    if (shadowRef.current) {
      const shadowScale = THREE.MathUtils.lerp(0.72, 0.96, walkEase);
      shadowRef.current.scale.set(shadowScale, shadowScale * 0.4, 1);
      shadowRef.current.position.x = groupRef.current.position.x;
      shadowRef.current.position.z = groupRef.current.position.z;
      shadowRef.current.material.opacity = 0.65 * Math.max(0.1, 1 - scroll * 2.4);
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        {/* Full head-to-heels portrait with explicit renderOrder so it never z-fights or blinks */}
        <mesh position={[0, -0.08, 0]} renderOrder={5}>
          <planeGeometry args={[2.06, 3.09]} />
          <meshBasicMaterial
            ref={heroMatRef}
            map={texture}
            transparent
            opacity={1}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>

        {/* Subtle luminous gold halo ring behind shoulders */}
        <mesh ref={auraRef} position={[0.02, 0.26, -0.35]} renderOrder={1}>
          <ringGeometry args={[1.02, 1.07, 96]} />
          <meshBasicMaterial
            color="#d4af37"
            transparent
            opacity={0.28}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Secondary emerald orbital arc behind figure */}
        <mesh position={[0.02, 0.2, -0.55]} rotation={[0.28, -0.15, 0.6]} renderOrder={1}>
          <torusGeometry args={[1.34, 0.008, 12, 120, Math.PI * 1.35]} />
          <meshBasicMaterial
            color="#10b981"
            transparent
            opacity={0.34}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Realistic dark contact shadow ellipse grounded on runway */}
      <mesh ref={shadowRef} position={[0, -1.61, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.05, 48]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.62} depthWrite={false} />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Reflective Runway Stage, Volumetric Cones & Floating Tech Constellation    */
/* -------------------------------------------------------------------------- */
function RunwayEnvironment({ scrollProgress }) {
  const ringsRef = useRef();
  const gridRef = useRef();
  const nodesRef = useRef();

  const constellation = useMemo(() => {
    const pts = [];
    const lines = [];
    for (let i = 0; i < 44; i++) {
      const angle = (i / 44) * Math.PI * 2;
      const radius = 3.2 + Math.random() * 5.2;
      pts.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          (Math.random() - 0.35) * 4.8,
          -2.5 + Math.sin(angle) * (radius * 0.55)
        )
      );
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 2.4) {
          lines.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3));
    return { pts, lineGeo };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const s = scrollProgress.current;
    if (ringsRef.current) {
      ringsRef.current.rotation.z = t * 0.05;
      ringsRef.current.position.y = -1.6 + Math.sin(t * 0.4) * 0.03;
    }
    if (gridRef.current) {
      gridRef.current.position.z = ((t * 0.35) % 1.2) - 0.6;
    }
    if (nodesRef.current) {
      nodesRef.current.rotation.y = t * 0.035 + s * 0.6;
    }
  });

  return (
    <group>
      {/* Polished dark obsidian floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.63, -1]}>
        <planeGeometry args={[48, 48]} />
        <meshStandardMaterial color="#040814" metalness={0.85} roughness={0.28} />
      </mesh>

      {/* Subtle gold runway lane grid */}
      <group ref={gridRef} position={[0, -1.62, -2]}>
        <gridHelper args={[28, 28, '#d4af37', '#11224a']} />
      </group>

      {/* Glowing circular stage dais rings */}
      <group ref={ringsRef} position={[1.4, -1.6, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <ringGeometry args={[1.38, 1.41, 96]} />
          <meshBasicMaterial color="#d4af37" transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <mesh>
          <ringGeometry args={[2.15, 2.17, 96]} />
          <meshBasicMaterial color="#10b981" transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <mesh>
          <ringGeometry args={[3.15, 3.165, 96]} />
          <meshBasicMaterial color="#d4af37" transparent opacity={0.18} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>

      {/* Overhead volumetric warm-gold spotlight cone */}
      <mesh position={[1.6, 2.5, -0.4]} rotation={[0.08, 0, -0.14]}>
        <coneGeometry args={[3.2, 8.8, 48, 1, true]} />
        <meshBasicMaterial
          color="#d4af37"
          transparent
          opacity={0.048}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Secondary emerald rim volumetric cone */}
      <mesh position={[-2.4, 2.1, -2.5]} rotation={[0.12, 0, 0.25]}>
        <coneGeometry args={[2.8, 8.2, 48, 1, true]} />
        <meshBasicMaterial
          color="#10b981"
          transparent
          opacity={0.042}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Subtle Neural Network Constellation */}
      <group ref={nodesRef} position={[0, 0.4, -3.6]}>
        <lineSegments geometry={constellation.lineGeo}>
          <lineBasicMaterial color="#d4af37" transparent opacity={0.09} blending={THREE.AdditiveBlending} />
        </lineSegments>
        {constellation.pts.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.032, 8, 8]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? '#e8c973' : '#34d399'}
              transparent
              opacity={0.55}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>

      {/* Floating Glassy Geometric Accents */}
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.55}>
        <mesh position={[-3.8, 1.35, -2.2]}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.18} wireframe transparent opacity={0.45} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[4.1, 1.65, -2.6]}>
          <icosahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial color="#10b981" metalness={0.85} roughness={0.2} wireframe transparent opacity={0.42} />
        </mesh>
      </Float>

      {/* Golden & Emerald Bokeh Particles */}
      <Sparkles count={95} scale={[14, 7, 10]} size={2.2} speed={0.35} opacity={0.62} color="#f5e1a4" />
      <Sparkles count={50} scale={[12, 6, 8]} size={1.8} speed={0.28} opacity={0.45} color="#34d399" />
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Cinematic Camera Choreography                                            */
/* -------------------------------------------------------------------------- */
function CameraRig({ introProgress, scrollProgress, pointerRef }) {
  const { camera } = useThree();

  useFrame(() => {
    const intro = introProgress.current;
    const scroll = scrollProgress.current;

    const targetZ = THREE.MathUtils.lerp(6.8, 5.65, intro) + scroll * 1.35;
    const targetY = THREE.MathUtils.lerp(0.55, 0.14, intro) - scroll * 0.45 + pointerRef.current.y * 0.18;
    const targetX = pointerRef.current.x * 0.24;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    camera.lookAt(THREE.MathUtils.lerp(0, 0.48, intro), 0.1 - scroll * 0.35, -0.35);
  });

  return null;
}

/* -------------------------------------------------------------------------- */
/* Root Canvas Export                                                         */
/* -------------------------------------------------------------------------- */
export default function CinematicCanvas({ introProgress, scrollProgress }) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [hasCustomGlb, setHasCustomGlb] = useState(false);

  // Detect optional custom rigged GLB model placed in /public/models/ashika.glb
  // Checks content-type so Vite's SPA HTML fallback never triggers a false positive
  useEffect(() => {
    let active = true;
    fetch(PROFILE.images.optionalGlbModel, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        const isRealBinaryGlb =
          res.ok &&
          !contentType.includes('text/html') &&
          (contentType.includes('model/gltf-binary') || contentType.includes('application/octet-stream'));
        if (active && isRealBinaryGlb) setHasCustomGlb(true);
      })
      .catch(() => {
        // Silently stay on the photorealistic real-photo 3D stage character
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* Subtle radial stage glow behind the 3D scene */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 65% at 72% 42%, rgba(212,175,55,0.14) 0%, rgba(16,185,129,0.06) 40%, rgba(3,6,15,0) 72%), radial-gradient(ellipse 65% 55% at 22% 78%, rgba(16,185,129,0.08) 0%, transparent 65%), linear-gradient(180deg, #03060f 0%, #060d1f 55%, #03060f 100%)',
        }}
      />

      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.55, 6.2], fov: 42, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#03060f', 7.5, 22]} />
        <ambientLight intensity={0.42} color="#dce6ff" />
        <spotLight position={[4, 7, 4]} angle={0.45} penumbra={0.8} intensity={3.2} color="#f5e1a4" />
        <spotLight position={[-4.5, 5, 2]} angle={0.5} penumbra={0.9} intensity={1.8} color="#34d399" />
        <pointLight position={[0, -1, 2]} intensity={0.7} color="#d4af37" />

        <CameraRig introProgress={introProgress} scrollProgress={scrollProgress} pointerRef={pointerRef} />
        <RunwayEnvironment scrollProgress={scrollProgress} />

        <React.Suspense fallback={null}>
          {hasCustomGlb ? (
            <RiggedGlbCharacter url={PROFILE.images.optionalGlbModel} introProgress={introProgress} />
          ) : (
            <PhotorealisticAshikaStage
              introProgress={introProgress}
              scrollProgress={scrollProgress}
              pointerRef={pointerRef}
            />
          )}
        </React.Suspense>
      </Canvas>

      {/* Soft cinematic vignette & subtle grain */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 88% 82% at 50% 48%, transparent 52%, rgba(2,4,10,0.82) 100%)',
        }}
      />
      <div className="absolute inset-0 cinematic-grain opacity-40 pointer-events-none" />
    </div>
  );
}
