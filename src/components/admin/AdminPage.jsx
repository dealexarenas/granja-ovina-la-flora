import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Eye,
  EyeOff,
  LayoutGrid,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Settings,
  Sprout,
} from 'lucide-react';
import { useGranja } from '../../context/GranjaContext';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';
import { isModifiedClick, navigateTo } from '../../utils/navigation';
import GeneralSettingsTab from './GeneralSettingsTab';
import ItemsManagerTab from './ItemsManagerTab';

export default function AdminPage() {
  const { granjaData, loading: dataLoading, refreshGranjaData, itemsRows } = useGranja();

  const [session, setSession] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(isSupabaseConfigured);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('generales');

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setCheckingAuth(false);
      return undefined;
    }

    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (mounted) {
          setSession(data?.session ?? null);
          setCheckingAuth(false);
        }
      })
      .catch(() => {
        if (mounted) setCheckingAuth(false);
      });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (mounted) {
        setSession(nextSession);
        setCheckingAuth(false);
      }
    });

    return () => {
      mounted = false;
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  const handleLogin = async (event) => {
    event.preventDefault();
    setAuthError('');

    if (!isSupabaseConfigured || !supabase) {
      setAuthError(
        'Configura tus credenciales reales en .env.local (VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY) y reinicia el servidor.'
      );
      return;
    }

    setSigningIn(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        const msg = (error.message || '').toLowerCase();
        if (msg.includes('invalid login credentials')) {
          setAuthError('Correo o contraseña incorrectos. Verifica tu usuario en Supabase Auth.');
        } else {
          setAuthError(error.message || 'No se pudo iniciar sesión.');
        }
      } else {
        setPassword('');
        await refreshGranjaData();
      }
    } catch (err) {
      setAuthError(err?.message || 'Error de conexión al intentar iniciar sesión.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FDFBF7] px-4 text-[#1B4332]">
        <Loader2 className="h-8 w-8 animate-spin text-[#40916C]" />
        <p className="mt-3 text-sm font-medium text-[#52605A]">
          Verificando sesión de administrador...
        </p>
      </div>
    );
  }

  // Vista 1: Inicio de sesión protegido
  if (!session) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-[#FDFBF7] bg-botanical-grid px-4 py-8 sm:px-6">
        <div className="mx-auto w-full max-w-md">
          <a
            href="/"
            onClick={(event) => {
              if (isModifiedClick(event)) return;
              event.preventDefault();
              navigateTo('/');
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/15 bg-white px-4 py-2 text-xs font-semibold text-[#1B4332] shadow-2xs transition-colors hover:border-[#40916C] hover:bg-[#E9F3EE]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#40916C]" />
            <span>Volver a la web pública</span>
          </a>
        </div>

        <main className="mx-auto my-8 w-full max-w-md">
          <div className="overflow-hidden rounded-3xl border border-[#1B4332]/12 bg-white p-6 shadow-xl shadow-[#1B4332]/8 sm:p-8">
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B4332] text-[#FDFBF7] shadow-xs">
                <Sprout className="h-6 w-6 text-[#D4A373]" />
              </span>
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#40916C]">
                  <Lock className="h-3 w-3" />
                  Modo Administrador
                </span>
                <h1 className="text-2xl font-semibold text-[#1B4332]">
                  {granjaData.identidad.nombre}
                </h1>
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#52605A]">
              Ingresa con tu correo y contraseña de administrador para gestionar fotografías,
              textos, animales, productos y cápsulas educativas.
            </p>

            {!isSupabaseConfigured && (
              <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
                <p className="flex items-center gap-1.5 font-bold">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                  <span>Variables de Supabase pendientes</span>
                </p>
                <p className="mt-1">
                  Actualiza <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code> en{' '}
                  <code>.env.local</code> (o en Vercel) con las credenciales reales de tu proyecto.
                </p>
              </div>
            )}

            {authError && (
              <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700">
                {authError}
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]"
                >
                  Correo electrónico
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@granjaovinalaflora.co"
                  className="mt-1.5 w-full rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] px-3.5 py-3 text-sm text-[#1F2937] placeholder:text-[#52605A]/55 focus:border-[#40916C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#40916C]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]"
                >
                  Contraseña
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] py-3 pl-3.5 pr-11 text-sm text-[#1F2937] placeholder:text-[#52605A]/55 focus:border-[#40916C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#40916C]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-[#52605A] hover:bg-[#E9F3EE] hover:text-[#1B4332]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={signingIn}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-5 py-3.5 text-sm font-semibold text-[#FDFBF7] shadow-sm transition-all hover:bg-[#40916C] disabled:opacity-60"
              >
                {signingIn ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Lock className="h-4 w-4 text-[#D4A373]" />
                )}
                <span>{signingIn ? 'Iniciando sesión...' : 'Entrar al Panel Administrador'}</span>
              </button>
            </form>
          </div>
        </main>

        <p className="text-center text-xs text-[#52605A]">
          Acceso exclusivo · {granjaData.identidad.nombre}
        </p>
      </div>
    );
  }

  // Vista 2: Panel Administrador Autenticado
  return (
    <div className="min-h-screen bg-[#F5EFE6]/55 text-[#1F2937]">
      {/* Barra superior del panel */}
      <header className="sticky top-0 z-30 border-b border-[#1B4332]/12 bg-[#132F23] text-[#FDFBF7] shadow-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332] ring-1 ring-[#FDFBF7]/15">
              <Sprout className="h-5 w-5 text-[#D4A373]" />
            </span>
            <div>
              <p className="font-editorial text-base font-semibold leading-tight text-[#FDFBF7] sm:text-lg">
                Panel Administrador · La Flora
              </p>
              <p className="max-w-[200px] truncate text-[11px] text-[#FDFBF7]/70 sm:max-w-xs">
                {session.user?.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => refreshGranjaData()}
              disabled={dataLoading}
              title="Sincronizar datos desde Supabase"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#FDFBF7]/15 bg-[#1B4332] px-3 py-2 text-xs font-semibold text-[#FDFBF7] transition-colors hover:bg-[#244F3B] disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${dataLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Sincronizar</span>
            </button>

            <a
              href="/"
              onClick={(event) => {
                if (isModifiedClick(event)) return;
                event.preventDefault();
                navigateTo('/');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#FDFBF7]/15 bg-[#1B4332] px-3 py-2 text-xs font-semibold text-[#FDFBF7] transition-colors hover:bg-[#244F3B]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#D4A373]" />
              <span>Ver Web</span>
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FDFBF7]/12 px-3 py-2 text-xs font-semibold text-[#FDFBF7] transition-colors hover:bg-red-600"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Navegación por pestañas responsiva */}
        <div
          role="tablist"
          aria-label="Secciones del panel administrador"
          className="grid grid-cols-1 gap-2.5 rounded-2xl border border-[#1B4332]/10 bg-white p-2 shadow-2xs sm:grid-cols-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'generales'}
            onClick={() => setActiveTab('generales')}
            className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
              activeTab === 'generales'
                ? 'bg-[#1B4332] text-[#FDFBF7] shadow-xs'
                : 'text-[#1F2937] hover:bg-[#E9F3EE]/70 hover:text-[#1B4332]'
            }`}
          >
            <Settings
              className={`h-4.5 w-4.5 shrink-0 ${
                activeTab === 'generales' ? 'text-[#D4A373]' : 'text-[#40916C]'
              }`}
            />
            <span>Datos Generales</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'registros'}
            onClick={() => setActiveTab('registros')}
            className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
              activeTab === 'registros'
                ? 'bg-[#1B4332] text-[#FDFBF7] shadow-xs'
                : 'text-[#1F2937] hover:bg-[#E9F3EE]/70 hover:text-[#1B4332]'
            }`}
          >
            <LayoutGrid
              className={`h-4.5 w-4.5 shrink-0 ${
                activeTab === 'registros' ? 'text-[#D4A373]' : 'text-[#40916C]'
              }`}
            />
            <span>Catálogo, Productos, Naturaleza y Escuela</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                activeTab === 'registros'
                  ? 'bg-[#FDFBF7]/20 text-[#FDFBF7]'
                  : 'bg-[#F5EFE6] text-[#52605A]'
              }`}
            >
              {itemsRows.length}
            </span>
          </button>
        </div>

        {/* Contenido de la pestaña activa */}
        <div className="mt-6">
          {activeTab === 'generales' ? <GeneralSettingsTab /> : <ItemsManagerTab />}
        </div>
      </main>
    </div>
  );
}
