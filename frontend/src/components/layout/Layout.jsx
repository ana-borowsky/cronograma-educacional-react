import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import LoginModal from '../LoginModal'

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
)

const Layout = ({ children }) => {
  const location = useLocation()
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [userName, setUserName] = useState('Estudante')

  useEffect(() => {
    fetch('http://localhost:8800/user/1')
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data?.name) setUserName(data.name) })
      .catch(() => {})
  }, [])

  const initials = userName
    .split(' ')
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() ?? '')
    .join('')

  const NavTab = ({ href, children }) => {
    const isActive = location.pathname === href
    return (
      <Link
        to={href}
        className={`
          flex items-center gap-2 px-4 py-1.5 text-sm font-medium rounded-full
          transition duration-200 ease-in-out
          ${isActive
            ? 'bg-gray-100 text-gray-800 border border-gray-300'
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
          }
        `}
      >
        {children}
      </Link>
    )
  }

  return (
    <div className="flex flex-col w-screen min-w-[320px] min-h-[100vh]">
      <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between px-6 py-2">
          <Link to="/" className="transition-transform duration-300 hover:scale-105">
            <img src="/assets/logo.svg" style={{ width: '120px', height: 'auto' }} alt="Beezer" />
          </Link>

          <div className="flex gap-2">
            <NavTab href="/disciplines">Disciplinas</NavTab>
            <NavTab href="/scheduleandtasks">Cronograma</NavTab>
          </div>

          {/* User chip */}
          <button
            onClick={() => setIsLoginModalOpen(true)}
            className="cursor-pointer flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-gray-50 hover:bg-gray-100 transition text-sm text-gray-700"
          >
            <span className="w-6 h-6 rounded-full bg-yellow-500 text-yellow-900 flex items-center justify-center text-xs font-bold flex-shrink-0">
              {initials || <UserIcon />}
            </span>
            <span className="max-w-[140px] truncate font-medium">{userName}</span>
          </button>
        </div>
      </header>

      <main className="flex flex-col items-stretch flex-grow">
        {children}
      </main>

      {isLoginModalOpen && <LoginModal onClose={() => setIsLoginModalOpen(false)} />}
    </div>
  )
}

export default Layout
