import { useRef, useState } from 'react';

const STATS = [
  { value: '100%', label: 'Hecho a mano' },
  { value: 'Cajamarca', label: 'Origen andino' },
  { value: 'Única', label: 'Pieza artesanal' },
];

export default function Hero() {
  const [rotation, setRotation] = useState({ x: -3, y: -12 });
  const [dragging, setDragging] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const pointer = useRef({ x: 0, y: 0, rotationX: 0, rotationY: 0 });

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    pointer.current = {
      x: event.clientX,
      y: event.clientY,
      rotationX: rotation.x,
      rotationY: rotation.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    setInteracted(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const dx = event.clientX - pointer.current.x;
    const dy = event.clientY - pointer.current.y;
    setRotation({
      y: pointer.current.rotationY + dx * 0.62,
      x: Math.max(-18, Math.min(18, pointer.current.rotationX - dy * 0.22)),
    });
  };

  const stopDragging = () => setDragging(false);

  return (
    <section
      id="inicio"
      className="relative isolate min-h-[760px] overflow-hidden bg-[#f4eee3] px-6 pb-16 pt-28 text-ink-900 md:min-h-[780px] md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-24 top-12 h-[580px] w-[580px] rounded-full bg-[#e8d9c4]/60 blur-2xl" />
        <div className="absolute -bottom-48 left-[34%] h-[420px] w-[620px] rounded-full bg-[#d9e1c4]/60 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'radial-gradient(#8b765d 0.7px, transparent 0.7px)', backgroundSize: '18px 18px' }} />
      </div>

      <div className="mx-auto grid min-h-[610px] max-w-7xl items-center gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative z-10 max-w-2xl py-8 text-left">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-clay-700">
            <span className="h-px w-10 bg-clay-600" />
            Artesanía cajamarquina · Hecho a mano
          </p>

          <h1 className="mt-6 text-5xl font-semibold leading-[1.05] text-ink-900 sm:text-6xl lg:text-7xl">
            Una historia tejida
            <span className="mt-2 block font-display italic text-clay-600">hilo por hilo.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-700 sm:text-lg">
            Conoce nuestra llama tejida a mano: una pieza llena de color, paciencia y tradición.
            Gírala, explora sus detalles y descubre el encanto de la artesanía.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#catalogo" className="inline-flex items-center justify-center rounded-full bg-clay-600 px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-clay-900/15 transition hover:-translate-y-0.5 hover:bg-clay-700">
              Explorar colecciones
            </a>
            <a href="#artesana" className="inline-flex items-center justify-center rounded-full border border-ink-900/25 px-8 py-3.5 text-sm font-semibold tracking-wide text-ink-900 transition hover:border-ink-900 hover:bg-white/50">
              Conoce a la artesana
            </a>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-ink-900/15 pt-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dd className="font-display text-xl font-semibold text-ink-900 sm:text-2xl">{stat.value}</dd>
                <dt className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ink-700 sm:text-xs">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto flex w-full max-w-[620px] items-center justify-center py-2 lg:py-0">
          <div className="pointer-events-none absolute bottom-[7%] left-[12%] right-[12%] h-12 rounded-[50%] bg-[#75634d]/25 blur-2xl" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[min(78vw,520px)] w-[min(78vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#a28b6b]/20" />
          <div
            className={`llama-3d-stage relative z-10 flex aspect-[0.82] w-full max-w-[480px] touch-none select-none items-center justify-center ${dragging ? 'is-dragging' : ''} ${!interacted ? 'is-idle' : ''}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDragging}
            onPointerCancel={stopDragging}
            onLostPointerCapture={stopDragging}
            role="img"
            aria-label="Llama artesanal tejida a mano. Arrastra para girarla."
          >
            <div
              className="llama-3d-object relative flex h-full w-full items-center justify-center"
              style={{ transform: `perspective(1100px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}
            >
              <div className="llama-3d-side absolute inset-y-[9%] left-[13%] right-[13%] rounded-[48%] bg-[#b9a78c]/10 blur-xl" />
              <img
                src="/img/llama-3d.png"
                alt=""
                draggable={false}
                className="relative z-10 h-[94%] max-w-full object-contain drop-shadow-[0_28px_22px_rgba(48,39,27,0.20)]"
              />
              <div className="pointer-events-none absolute bottom-[5%] left-1/2 h-5 w-[54%] -translate-x-1/2 rounded-[50%] bg-[#554633]/20 blur-lg" />
            </div>
          </div>
          <div className="pointer-events-none absolute bottom-2 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/70 bg-white/65 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-700 shadow-sm backdrop-blur-sm">
            {dragging ? 'Suelta para explorar' : '↔ Arrastra con el mouse para girar'}
          </div>
        </div>
      </div>
    </section>
  );
}
