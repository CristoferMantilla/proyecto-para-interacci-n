import Llama3D from '@/components/Llama3D';

const STATS = [
  { value: '100%', label: 'Hecho a mano' },
  { value: 'Cajamarca', label: 'Origen andino' },
  { value: 'Única', label: 'Pieza artesanal' },
];

export default function Hero() {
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
          <div className="relative z-10">
            <Llama3D />
          </div>
        </div>
      </div>
    </section>
  );
}
