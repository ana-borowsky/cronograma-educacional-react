import { useState } from 'react'
import { Link } from 'react-router-dom'
import Lottie from 'lottie-react'
import gatinhoBalao from '@/animations/gatinho_balao.json'
import LoginModal from '../components/LoginModal'
import SignupModal from '../components/SignupModal'
import { useDarkMode } from '@/lib/useDarkMode'

/* ── icons ─────────────────────────────────────────────────── */
const Zap = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
  </svg>
)
const CalendarCheck = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
  </svg>
)
const Brain = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15m-9.75-4.5a2.25 2.25 0 01-2.25 2.25M15 10.5a2.25 2.25 0 01-2.25 2.25m0 0H9.75m2.25 2.25v4.5m0-4.5l-2.25 2.25M12 19.5h.008v.008H12V19.5z" />
  </svg>
)
const Refresh = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
  </svg>
)

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 1 0 0 10A5 5 0 0 0 12 7z" />
  </svg>
)
const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75 9.75 9.75 0 0 1 8.25 6a9.72 9.72 0 0 1 .75-3.752A9.753 9.753 0 0 0 3 12c0 5.385 4.365 9.75 9.75 9.75 4.592 0 8.464-3.172 9.502-7.498z" />
  </svg>
)

/* ── mini schedule visual ──────────────────────────────────── */
const timeBlocks = [
  [{ h: 'h-1/4', color: 'bg-blue-500', label: 'Leitura' }, { h: 'h-[10%]', color: 'bg-gray-200 dark:bg-gray-700' }, { h: 'h-1/3', color: 'bg-red-500', label: 'Estudo P1' }, { h: 'h-1/5', color: 'bg-green-500', label: 'Revisão' }],
  [{ h: 'h-1/5', color: 'bg-blue-500', label: 'Algoritmos' }, { h: 'h-1/4', color: 'bg-red-500', label: 'Grafos' }, { h: 'h-[10%]', color: 'bg-gray-200 dark:bg-gray-700' }, { h: 'h-1/4', color: 'bg-green-500', label: 'Pesquisa' }],
  [{ h: 'h-1/3', color: 'bg-red-500', label: 'I.C.' }, { h: 'h-1/5', color: 'bg-blue-500', label: 'Monitoria' }, { h: 'h-[10%]', color: 'bg-gray-200 dark:bg-gray-700' }, { h: 'h-1/4', color: 'bg-green-500', label: 'Lista' }],
  [{ h: 'h-1/5', color: 'bg-blue-500', label: 'Rust' }, { h: 'h-1/4', color: 'bg-red-500', label: 'Pesquisa' }, { h: 'h-[10%]', color: 'bg-gray-200 dark:bg-gray-700' }, { h: 'h-1/3', color: 'bg-green-500', label: 'Revisão P2' }],
  [{ h: 'h-1/4', color: 'bg-red-500', label: 'Estudo P1' }, { h: 'h-1/4', color: 'bg-blue-500', label: 'Trabalho' }, { h: 'h-[10%]', color: 'bg-gray-200 dark:bg-gray-700' }, { h: 'h-1/3', color: 'bg-green-500', label: 'Grafos' }],
]

/* ── page ───────────────────────────────────────────────────── */
const Home = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isSignupOpen, setIsSignupOpen] = useState(false)
  const [dark, setDark] = useDarkMode()

  const openLogin = () => { setIsSignupOpen(false); setIsLoginOpen(true) }
  const openSignup = () => { setIsLoginOpen(false); setIsSignupOpen(true) }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">

      {/* ── Navbar ─────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-20 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link to="/">
            <img src="/assets/logo.svg" style={{ width: '80px', height: 'auto' }} alt="Beezer" />
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDark(d => !d)}
              className="cursor-pointer flex items-center justify-center w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-500 dark:text-gray-400"
              aria-label={dark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              onClick={openLogin}
              className="cursor-pointer text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition px-3 py-1.5"
            >
              Entrar
            </button>
            <button
              onClick={openSignup}
              className="cursor-pointer flex items-center gap-1.5 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-yellow-900 font-semibold text-sm rounded-full transition"
            >
              Começar grátis
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="pt-32 pb-24 px-6 flex flex-col items-center text-center">
        <img
          src="/assets/logo.svg"
          style={{ width: '340px', height: 'auto' }}
          alt="Beezer"
          className="mb-10"
        />

        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-gray-900 dark:text-white max-w-2xl mb-6">
          Domine seus estudos.<br />
          <span className="text-yellow-500">No prazo, sem estresse.</span>
        </h1>

        <p className="text-lg text-gray-400 max-w-lg mb-10 leading-relaxed">
          Inteligência artificial que planeja, realoca e otimiza sua agenda acadêmica — para que você foque no que importa.
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={openSignup}
            className="cursor-pointer flex items-center gap-2 px-7 py-3.5 bg-yellow-500 hover:bg-yellow-600 text-yellow-900 font-bold text-base rounded-full shadow-md hover:shadow-lg transition duration-200"
          >
            <Zap /> Comece grátis
          </button>
          <button
            onClick={openLogin}
            className="cursor-pointer px-7 py-3.5 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium text-base border border-gray-200 dark:border-gray-700 rounded-full hover:border-gray-300 dark:hover:border-gray-500 transition duration-200"
          >
            Entrar
          </button>
        </div>

        {/* schedule preview */}
        <div className="mt-20 w-full max-w-xl bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-800 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-300" />
            <span className="w-3 h-3 rounded-full bg-yellow-300" />
            <span className="w-3 h-3 rounded-full bg-green-300" />
            <span className="ml-2 text-xs text-gray-400 font-medium">Cronograma otimizado por I.A.</span>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-950">
            <div className="grid grid-cols-5 gap-1.5 h-44 text-[8px] font-semibold">
              {['SEG', 'TER', 'QUA', 'QUI', 'SEX'].map((day, i) => (
                <div key={day} className="flex flex-col gap-0.5">
                  <div className="text-center text-gray-400 text-[10px] mb-1">{day}</div>
                  {timeBlocks[i].map((block, j) => (
                    <div
                      key={j}
                      className={`${block.h} ${block.color} text-white flex items-center justify-center rounded px-0.5 text-center overflow-hidden`}
                    >
                      {block.label}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Social proof strip ────────────────────────────── */}
      <div className="border-y border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-6 py-6 grid grid-cols-3 gap-4 text-center">
          {[
            { value: '100%', label: 'Alocação de agenda' },
            { value: 'Zero', label: 'Tarefas esquecidas' },
            { value: 'I.A.', label: 'Realocação automática' },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{value}</p>
              <p className="text-sm text-gray-400 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Features ──────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-yellow-500 text-center mb-4">Como funciona</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-16">
            Sua rotina, organizada em três passos
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Brain />,
                title: 'Cadastre suas disciplinas',
                desc: 'Adicione manualmente ou via I.A. com o plano de ensino da matéria. O Beezer entende o peso e a urgência de cada uma.',
                accent: 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
              },
              {
                icon: <CalendarCheck />,
                title: 'Defina seus horários livres',
                desc: 'Informe quando você pode estudar. A I.A. distribui as atividades de forma inteligente, respeitando suas disponibilidades.',
                accent: 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400',
              },
              {
                icon: <Refresh />,
                title: 'Conclua e realoque',
                desc: 'Marque o que fez. Se algo ficar para trás, a I.A. redistribui automaticamente para que nada fique pendente.',
                accent: 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
              },
            ].map(({ icon, title, desc, accent }) => (
              <div key={title} className="flex flex-col gap-4 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition duration-200">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${accent}`}>
                  {icon}
                </div>
                <h3 className="text-base font-bold text-gray-800 dark:text-gray-100">{title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Before / After ───────────────────────────────── */}
      <section className="py-24 px-6 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-yellow-500 text-center mb-4">A diferença é clara</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-16">
            Sem Beezer vs. com Beezer
          </h2>

          <div className="flex flex-col gap-10">
            {/* Without */}
            <div className="flex items-center gap-6">
              <img src="/assets/gatinho_rosto_triste.svg" style={{ width: '72px', height: '72px' }} alt="" className="flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-500 mb-2">Sem planejamento inteligente</p>
                <div className="h-10 flex rounded-lg overflow-hidden shadow-sm">
                  <div className="bg-red-400 w-[20%] flex items-center justify-start pl-2">
                    <span className="text-white text-xs font-bold">20%</span>
                  </div>
                  <div className="bg-red-100 dark:bg-red-950/40 flex-1 flex items-center pl-3">
                    <span className="text-red-400 text-xs">Tarefas acumuladas, prazos perdidos</span>
                  </div>
                </div>
              </div>
            </div>

            {/* With */}
            <div className="flex items-center gap-6">
              <img src="/assets/gatinho_rosto_feliz.svg" style={{ width: '72px', height: '72px' }} alt="" className="flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-500 mb-2">Com Beezer</p>
                <div className="h-10 flex rounded-lg overflow-hidden shadow-sm">
                  <div className="bg-green-400 w-full flex items-center pl-3">
                    <span className="text-white text-xs font-bold">100% alocado — tudo no prazo ✓</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────────── */}
      <section className="py-24 px-6 flex flex-col items-center text-center">
        <Lottie
          animationData={gatinhoBalao}
          loop
          autoplay
          className="w-48 mb-4"
        />

        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Pronto para parar de improvisar?
        </h2>
        <p className="text-gray-400 mb-10 max-w-sm">
          Junte-se a estudantes que já largaram as anotações caóticas e deixaram a I.A. trabalhar por eles.
        </p>

        <button
          onClick={openSignup}
          className="cursor-pointer flex items-center gap-2 px-8 py-4 bg-yellow-500 hover:bg-yellow-600 text-yellow-900 font-bold text-base rounded-full shadow-lg hover:shadow-xl transition duration-200"
        >
          <Zap /> Começar agora — é grátis
        </button>

        <img
          src="/assets/gatinho_esq.svg"
          style={{ width: '120px', height: 'auto' }}
          alt=""
          className="mt-16 opacity-60"
        />
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="border-t border-gray-100 dark:border-gray-800 py-8 px-6 text-center">
        <img src="/assets/logo.svg" style={{ width: '70px', height: 'auto' }} alt="Beezer" className="mx-auto mb-3 opacity-50" />
        <p className="text-xs text-gray-300">© 2026 Beezer. Todos os direitos reservados.</p>
      </footer>

      {isLoginOpen && <LoginModal onClose={() => setIsLoginOpen(false)} onSignupClick={openSignup} />}
      {isSignupOpen && <SignupModal onClose={() => setIsSignupOpen(false)} onLoginClick={openLogin} />}
    </div>
  )
}

export default Home
