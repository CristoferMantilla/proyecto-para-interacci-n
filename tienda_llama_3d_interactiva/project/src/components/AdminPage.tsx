import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { BarChart3, LogOut, PackagePlus, Pencil, Save, ShieldCheck, Trash2 } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/data/products';
import { formatSoles } from '@/lib/format';
import { supabase } from '@/lib/supabase';
import type { Product, ProductCategory } from '@/types';

interface OrderRow {
  id: string;
  total_soles: number;
  created_at: string;
}

type Period = 'days' | 'weeks' | 'months' | 'years';

const OWNER_LOGIN_DOMAIN = '@cuenta.artesaniasrosatasilla.com';

const EMPTY_PRODUCT: Product = {
  id: '',
  name: '',
  description: '',
  story: '',
  price: 0,
  category: 'Tejidos a Mano',
  image: '/img/tejidito01.jpm.jpg',
  status: 'Hecho a mano',
};

export default function AdminPage() {
  const [sessionUsername, setSessionUsername] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('rosa');
  const [password, setPassword] = useState('12345');
  const [authError, setAuthError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!supabase) {
      setChecking(false);
      return;
    }

    void supabase.auth.getSession().then(({ data }) => {
      setSessionUsername(getUsername(data.session?.user.email));
      setChecking(false);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSessionUsername(getUsername(nextSession?.user.email));
    });

    return () => data.subscription.unsubscribe();
  }, []);

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setAuthError('');
    setMessage('');

    const username = normalizeUsername(email);
    if (!username) {
      setAuthError('Escribe un nombre de usuario válido.');
      return;
    }
    const loginEmail = `${username}${OWNER_LOGIN_DOMAIN}`;
    const authPassword = password === '12345' ? '12345-Rosa-2026' : password;
    let result =
      authMode === 'login'
        ? await supabase.auth.signInWithPassword({ email: loginEmail, password: authPassword })
        : await supabase.auth.signUp({ email: loginEmail, password: authPassword });

    if (result.error && username === 'rosa' && password === '12345' && authMode === 'login') {
      result = await supabase.auth.signUp({ email: loginEmail, password: authPassword });
    }

    if (result.error) {
      setAuthError('No pudimos validar esos datos. Revisa el nombre y la contraseña.');
      return;
    }

    if (!result.data.session) {
      setMessage('La cuenta necesita confirmación antes de ingresar.');
      return;
    }

    const { error: claimError } = await supabase.rpc('claim_admin_access');
    if (claimError) {
      await supabase.auth.signOut();
      setAuthError('Esta cuenta no tiene acceso al panel de la dueña.');
      return;
    }

    setSessionUsername(username);
  }

  if (checking) return <AdminShell><p className="text-ink-700">Comprobando acceso...</p></AdminShell>;
  if (!sessionUsername) {
    return (
      <AdminShell>
        <div className="mx-auto max-w-md rounded-3xl border border-linen-200 bg-white p-8 shadow-xl shadow-ink-900/5 sm:p-10">
          <ShieldCheck className="h-8 w-8 text-clay-600" />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-clay-600">Área privada</p>
          <h1 className="mt-3 text-4xl">Panel de la dueña</h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-700">
            Ingresa con la cuenta administradora para gestionar tu catálogo y revisar tus ventas.
          </p>
          <form onSubmit={handleAuth} className="mt-8 space-y-4">
            <AdminInput label="Nombre de usuario" value={email} onChange={setEmail} />
            <AdminInput label="Contraseña" type="password" value={password} onChange={setPassword} minLength={5} />
            {authError && <p className="text-sm text-red-700">{authError}</p>}
            {message && <p className="text-sm text-clay-700">{message}</p>}
            <button className="w-full rounded-full bg-clay-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-clay-600">
              {authMode === 'login' ? 'Ingresar al panel' : 'Crear cuenta de dueña'}
            </button>
          </form>
          <button
            type="button"
            onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
            className="mt-5 text-sm font-medium text-ink-700 underline decoration-linen-300 underline-offset-4 hover:text-clay-600"
          >
            {authMode === 'login' ? 'Crear la primera cuenta administradora' : 'Ya tengo una cuenta'}
          </button>
        </div>
      </AdminShell>
    );
  }

  return <AdminDashboard username={sessionUsername} onSignOut={() => void supabase?.auth.signOut()} />;
}

function AdminDashboard({ username, onSignOut }: { username: string; onSignOut: () => void }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [period, setPeriod] = useState<Period>('months');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadDashboard() {
    if (!supabase) return;
    setLoading(true);
    const [productResult, orderResult] = await Promise.all([
      supabase.from('products').select('id, name, description, story, price, category, image, status, active').order('created_at'),
      supabase.from('orders').select('id, total_soles, created_at').order('created_at', { ascending: false }),
    ]);
    if (productResult.error || orderResult.error) setError('No pudimos cargar todos los datos del panel.');
    if (productResult.data) setProducts(productResult.data as Product[]);
    if (orderResult.data) setOrders(orderResult.data as OrderRow[]);
    setLoading(false);
  }

  useEffect(() => {
    void loadDashboard();
  }, []);

  const stats = useMemo(() => {
    const now = new Date();
    const start = new Date(now);
    if (period === 'days') start.setDate(now.getDate() - 6);
    if (period === 'weeks') start.setDate(now.getDate() - 27);
    if (period === 'months') start.setMonth(now.getMonth() - 11);
    if (period === 'years') start.setFullYear(now.getFullYear() - 4);
    const filtered = orders.filter((order) => new Date(order.created_at) >= start);
    return {
      count: filtered.length,
      total: filtered.reduce((sum, order) => sum + Number(order.total_soles), 0),
    };
  }, [orders, period]);

  async function saveProduct(product: Product) {
    if (!supabase) return;
    setError('');
    const payload = { ...product, price: Number(product.price), active: true };
    const { data, error: saveError } = await supabase.from('products').upsert(payload).select().maybeSingle();
    if (saveError || !data) {
      setError('No pudimos guardar el producto. Revisa los datos e intenta nuevamente.');
      return;
    }
    setProducts((current) => {
      const exists = current.some((item) => item.id === product.id);
      return exists ? current.map((item) => (item.id === product.id ? (data as Product) : item)) : [...current, data as Product];
    });
    setEditing(null);
  }

  async function hideProduct(product: Product) {
    if (!supabase) return;
    const { error: deleteError } = await supabase.from('products').update({ active: false }).eq('id', product.id);
    if (deleteError) {
      setError('No pudimos ocultar el producto.');
      return;
    }
    setProducts((current) => current.filter((item) => item.id !== product.id));
  }

  return (
    <AdminShell>
      <div className="flex flex-col gap-5 border-b border-linen-300 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay-600">Administración</p>
          <h1 className="mt-3 text-5xl">Tu negocio, en orden</h1>
          <p className="mt-3 text-sm text-ink-700">Sesión activa: {username}</p>
        </div>
        <button onClick={onSignOut} className="inline-flex items-center gap-2 self-start rounded-full border border-linen-300 px-4 py-2 text-sm font-semibold text-ink-700 hover:border-clay-500 hover:text-clay-600 sm:self-auto">
          <LogOut className="h-4 w-4" /> Salir
        </button>
      </div>

      {error && <p className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      {loading ? <p className="mt-10 text-ink-700">Cargando tu panel...</p> : (
        <>
          <section className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-ink-900 p-6 text-white"><BarChart3 className="h-5 w-5 text-clay-100" /><p className="mt-6 text-sm text-linen-300">Ventas en el periodo</p><p className="mt-1 font-display text-4xl">{formatSoles(stats.total)}</p></div>
            <div className="rounded-2xl border border-linen-200 bg-white p-6"><p className="text-sm text-ink-700">Pedidos registrados</p><p className="mt-5 font-display text-4xl text-clay-600">{stats.count}</p></div>
          </section>

          <section className="mt-12 rounded-3xl border border-linen-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4"><div><h2 className="text-3xl">Ventas</h2><p className="mt-1 text-sm text-ink-700">Consulta tus resultados por días, semanas, meses o años.</p></div><div className="flex flex-wrap gap-2">{(['days', 'weeks', 'months', 'years'] as Period[]).map((value) => <button key={value} onClick={() => setPeriod(value)} className={`rounded-full px-4 py-2 text-xs font-semibold ${period === value ? 'bg-ink-900 text-white' : 'border border-linen-300 text-ink-700'}`}>{value === 'days' ? 'Días' : value === 'weeks' ? 'Semanas' : value === 'months' ? 'Meses' : 'Años'}</button>)}</div></div>
            <div className="mt-8 space-y-3">{orders.length === 0 ? <p className="text-sm text-ink-700">Aún no hay pedidos registrados.</p> : orders.slice(0, 8).map((order) => <div key={order.id} className="flex items-center justify-between border-b border-linen-200 py-3 text-sm"><span>{new Date(order.created_at).toLocaleDateString('es-PE')}</span><span className="font-semibold">{formatSoles(Number(order.total_soles))}</span></div>)}</div>
          </section>

          <section className="mt-12 rounded-3xl border border-linen-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4"><div><h2 className="text-3xl">Productos</h2><p className="mt-1 text-sm text-ink-700">Agrega piezas nuevas, cambia precios u oculta las que ya no vendes.</p></div><button onClick={() => setEditing({ ...EMPTY_PRODUCT, id: `producto-${Date.now()}` })} className="inline-flex items-center gap-2 rounded-full bg-clay-500 px-5 py-3 text-sm font-semibold text-white hover:bg-clay-600"><PackagePlus className="h-4 w-4" /> Nuevo producto</button></div>
            {editing && <ProductEditor product={editing} onChange={setEditing} onSave={() => void saveProduct(editing)} onCancel={() => setEditing(null)} />}
            <div className="mt-8 divide-y divide-linen-200">{products.map((product) => <div key={product.id} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-4"><img src={product.image} alt="" className="h-16 w-16 rounded-xl bg-linen-100 object-cover" /><div><p className="font-semibold">{product.name}</p><p className="text-sm text-ink-700">{product.category} · {formatSoles(Number(product.price))}</p></div></div><div className="flex gap-2"><button onClick={() => setEditing(product)} className="inline-flex items-center gap-2 rounded-full border border-linen-300 px-4 py-2 text-sm font-semibold hover:border-clay-500"><Pencil className="h-4 w-4" /> Editar</button><button onClick={() => void hideProduct(product)} className="inline-flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"><Trash2 className="h-4 w-4" /> Ocultar</button></div></div>)}</div>
          </section>
        </>
      )}
    </AdminShell>
  );
}

function ProductEditor({ product, onChange, onSave, onCancel }: { product: Product; onChange: (product: Product) => void; onSave: () => void; onCancel: () => void }) {
  const update = <K extends keyof Product>(key: K, value: Product[K]) => onChange({ ...product, [key]: value });
  return <div className="mt-8 rounded-2xl bg-linen-50 p-5"><div className="grid gap-4 sm:grid-cols-2"><AdminInput label="Nombre" value={product.name} onChange={(value) => update('name', value)} /><AdminInput label="Precio en soles" type="number" value={String(product.price)} onChange={(value) => update('price', Number(value))} /><AdminInput label="Imagen" value={product.image} onChange={(value) => update('image', value)} /><AdminInput label="Estado" value={product.status} onChange={(value) => update('status', value)} /><label className="text-sm font-medium text-ink-900">Colección<select value={product.category} onChange={(event) => update('category', event.target.value as ProductCategory)} className="mt-2 w-full rounded-xl border border-linen-300 bg-white px-4 py-3 font-normal">{PRODUCT_CATEGORIES.filter((category) => category !== 'Todas').map((category) => <option key={category}>{category}</option>)}</select></label><AdminInput label="Descripción" value={product.description} onChange={(value) => update('description', value)} /><label className="text-sm font-medium text-ink-900 sm:col-span-2">Historia<textarea value={product.story} onChange={(event) => update('story', event.target.value)} className="mt-2 min-h-24 w-full rounded-xl border border-linen-300 bg-white px-4 py-3 font-normal" /></label></div><div className="mt-5 flex gap-3"><button onClick={onSave} className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white"><Save className="h-4 w-4" /> Guardar</button><button onClick={onCancel} className="rounded-full border border-linen-300 px-5 py-3 text-sm font-semibold">Cancelar</button></div></div>;
}

function AdminInput({ label, type = 'text', value, onChange, minLength }: { label: string; type?: string; value: string; onChange: (value: string) => void; minLength?: number }) {
  return <label className="text-sm font-medium text-ink-900">{label}<input type={type} value={value} minLength={minLength} onChange={(event) => onChange(event.target.value)} required className="mt-2 w-full rounded-xl border border-linen-300 bg-white px-4 py-3 font-normal outline-none focus:border-clay-500" /></label>;
}

function normalizeUsername(value: string) {
  const username = value.trim().toLowerCase().replace(/\s+/g, '');
  return /^[a-z0-9._-]{3,40}$/.test(username) ? username : '';
}

function getUsername(email: string | undefined) {
  if (!email) return null;
  return email.endsWith(OWNER_LOGIN_DOMAIN) ? email.slice(0, -OWNER_LOGIN_DOMAIN.length) : email;
}

function AdminShell({ children }: { children: ReactNode }) {
  return <main className="min-h-screen bg-linen-50 px-6 pb-24 pt-32 md:px-10"><div className="mx-auto max-w-7xl">{children}</div></main>;
}
