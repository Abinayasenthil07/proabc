import { useState } from 'react'
import { useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Engineer', to: '/engineer' },
  { label: 'Our Services', to: '/services' },
  { label: 'Our Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const solidNavbar = scrolled || !isHome

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
      solidNavbar
        ? 'border-white/10 bg-[#111111]/95 shadow-lg backdrop-blur-md'
        : 'border-transparent bg-transparent'
    }`}>
      <nav className="site-container flex h-20 items-center justify-between" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
          <span className="grid h-10 w-10 place-items-center border-2 border-[#F5B82E] text-sm font-bold text-[#F5B82E]">
            AB
          </span>
          <span className="text-sm font-bold tracking-[0.16em] text-white sm:text-base">
            CONSTRUCTIONS
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm transition-colors duration-300 hover:text-[#F5B82E] ${
                  isActive ? 'text-[#F5B82E]' : 'text-[#E5E5E5]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/quote"
            className="bg-[#F5B82E] px-5 py-3 text-sm font-semibold text-[#111111] transition-colors duration-300 hover:bg-white"
          >
            GET A QUOTE
          </Link>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center text-white lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-white/10 bg-[#1C1C1C] lg:hidden">
          <div className="site-container flex flex-col py-5">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `border-b border-white/10 py-4 text-sm transition-colors ${
                    isActive ? 'text-[#F5B82E]' : 'text-[#E5E5E5]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/quote"
              onClick={closeMenu}
              className="mt-5 bg-[#F5B82E] px-5 py-3 text-center text-sm font-semibold text-[#111111]"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
