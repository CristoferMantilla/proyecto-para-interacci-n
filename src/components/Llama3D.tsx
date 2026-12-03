import { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows, Center } from '@react-three/drei';
import * as THREE from 'three';

const GLB_URL = '/img/llama-3d.glb';

function LlamaModel({ onInteract }: { onInteract: () => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const gltf = useGLTF(GLB_URL, true);

  useFrame((_, delta) => {
    if (groupRef.current && !groupRef.current!.userData.interacted) {
      groupRef.current!.rotation.y += delta * 0.3;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerDown={onInteract}
    >
      <Center>
        <primitive object={gltf.scene} scale={1} />
      </Center>
    </group>
  );
}

function LoadingFallback() {
  return (
    <mesh visible position={[0, 0, 0]}>
      <sphereGeometry args={[0.3, 32, 32]} />
      <meshStandardMaterial color="#d9c7a8" transparent opacity={0.4} />
    </mesh>
  );
}

function hasGLBFile(): Promise<boolean> {
  return fetch(GLB_URL, { method: 'HEAD' })
    .then((res) => {
      const type = res.headers.get('content-type') ?? '';
      return res.ok && !type.includes('text/html');
    })
    .catch(() => false);
}

export default function Llama3D() {
  const [glbAvailable, setGlbAvailable] = useState<boolean | null>(null);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    hasGLBFile().then(setGlbAvailable);
  }, []);

  if (glbAvailable === null) {
    return (
      <div className="aspect-[0.82] w-full max-w-[480px] animate-pulse rounded-[2rem] bg-[#e8d9c4]/40" />
    );
  }

  if (!glbAvailable) {
    return (
      <div className="relative aspect-[0.82] w-full max-w-[480px] select-none">
        <img
          src="/img/llama-3d.png"
          alt="Llama artesanal tejida a mano"
          draggable={false}
          className="h-full w-full object-contain drop-shadow-[0_28px_22px_rgba(48,39,27,0.20)]"
        />
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/70 bg-white/65 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-700 shadow-sm backdrop-blur-sm">
          Sube el archivo .glb para activar el 3D
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative aspect-[0.82] w-full max-w-[480px] touch-none select-none"
      style={{ cursor: 'grab' }}
    >
      <Canvas
        camera={{ position: [0, 0.4, 2.2], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        onPointerDown={(e) => { (e.target as HTMLElement).style.cursor = 'grabbing'; setInteracted(true); }}
        onPointerUp={(e) => { (e.target as HTMLElement).style.cursor = 'grab'; }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 5, 2]} intensity={1.2} />
        <directionalLight position={[-3, 2, -2]} intensity={0.4} />

        <Suspense fallback={<LoadingFallback />}>
          <LlamaModel onInteract={() => setInteracted(true)} />
          <Environment preset="studio" />
        </Suspense>

        <ContactShadows
          position={[0, -0.7, 0]}
          opacity={0.3}
          scale={3}
          blur={2.5}
          far={2}
        />

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 2.6}
          maxPolarAngle={Math.PI / 1.9}
          autoRotate={!interacted}
          autoRotateSpeed={0.8}
          target={[0, 0, 0]}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/70 bg-white/65 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-700 shadow-sm backdrop-blur-sm">
        {interacted ? 'Sigue girando para explorar' : 'Arrastra con el mouse para girar'}
      </div>
    </div>
  );
}
