import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows, Center } from '@react-three/drei';
import { Minus, Plus } from 'lucide-react';
import * as THREE from 'three';
import ProductImage from '@/components/ProductImage';

// Un producto muestra su modelo 3D si existe un .glb con el mismo nombre que su
// imagen (p. ej. /img/tejid02.jpm.jpg -> /img/tejid02.glb); si no, muestra la foto.
function glbUrlFor(imageSrc: string): string {
  const withoutExt = imageSrc.replace(/\.[^.]+$/, '');
  return `${withoutExt}.glb`;
}

function glbHasModel(url: string): Promise<boolean> {
  return fetch(url, { method: 'HEAD' })
    .then((res) => {
      const type = res.headers.get('content-type') ?? '';
      return res.ok && !type.includes('text/html');
    })
    .catch(() => false);
}

function Model({ url, onInteract }: { url: string; onInteract: () => void }) {
  const gltf = useGLTF(url, true);
  return (
    <group onPointerDown={onInteract}>
      <Center>
        <primitive object={gltf.scene} />
      </Center>
    </group>
  );
}

interface Model3DViewerProps {
  imageSrc: string;
  alt: string;
}

export default function Model3DViewer({ imageSrc, alt }: Model3DViewerProps) {
  const glbUrl = glbUrlFor(imageSrc);
  const [status, setStatus] = useState<'checking' | 'photo' | '3d'>('checking');
  const [interacted, setInteracted] = useState(false);
  const controlsRef = useRef<React.ComponentRef<typeof OrbitControls> | null>(null);

  useEffect(() => {
    setStatus('checking');
    setInteracted(false);
    let cancelled = false;
    glbHasModel(glbUrl).then((available) => {
      if (!cancelled) setStatus(available ? '3d' : 'photo');
    });
    return () => {
      cancelled = true;
    };
  }, [glbUrl]);

  const zoom = useCallback((direction: number) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const camera = controls.object as THREE.PerspectiveCamera;
    const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
    const newDistance = THREE.MathUtils.clamp(dir.length() + direction * 0.4, 1.2, 5);
    dir.setLength(newDistance);
    camera.position.copy(controls.target).add(dir);
    controls.update();
  }, []);

  if (status === 'checking') {
    return (
      <div className="h-full w-full animate-pulse rounded-3xl bg-linen-200/60" />
    );
  }

  if (status === 'photo') {
    return <ProductImage src={imageSrc} alt={alt} loading="eager" />;
  }

  return (
    <div className="relative h-full w-full touch-none select-none" style={{ cursor: 'grab' }}>
      <Canvas
        camera={{ position: [0, 0.4, 2.2], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        onPointerDown={(e) => { (e.target as HTMLElement).style.cursor = 'grabbing'; setInteracted(true); }}
        onPointerUp={(e) => { (e.target as HTMLElement).style.cursor = 'grab'; }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 5, 2]} intensity={1.2} />
        <directionalLight position={[-3, 2, -2]} intensity={0.4} />

        <Suspense fallback={null}>
          <Model url={glbUrl} onInteract={() => setInteracted(true)} />
          <Environment preset="studio" />
        </Suspense>

        <ContactShadows position={[0, -0.8, 0]} opacity={0.3} scale={4} blur={2.5} far={2} />

        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableZoom
          minDistance={1.2}
          maxDistance={5}
          minPolarAngle={Math.PI / 2.6}
          maxPolarAngle={Math.PI / 1.9}
          target={[0, 0, 0]}
        />
      </Canvas>

      <div className="absolute right-3 top-3 z-20 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => zoom(-1)}
          aria-label="Acercar"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 bg-white/80 text-ink-900 shadow-sm backdrop-blur-sm transition hover:bg-white hover:shadow"
        >
          <Plus className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => zoom(1)}
          aria-label="Alejar"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 bg-white/80 text-ink-900 shadow-sm backdrop-blur-sm transition hover:bg-white hover:shadow"
        >
          <Minus className="h-5 w-5" />
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/70 bg-white/65 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-700 shadow-sm backdrop-blur-sm">
        {interacted ? 'Sigue explorando el producto' : 'Arrastra para girar · rueda para acercar'}
      </div>
    </div>
  );
}
