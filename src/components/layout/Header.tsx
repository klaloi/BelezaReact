import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useUser, UserButton, SignInButton } from '@clerk/clerk-react'
import {
  Search, ShoppingBag, Heart, Menu, X,
  Sun, Moon, ChevronDown, Sparkles, Tag, LogIn
} from 'lucide-react'
import { useCartStore } from '@stores/cartStore'
import { useUIStore } from '@stores/uiStore'
import { useTheme } from '@contexts/ThemeContext'

const NAV_LINKS = [
  { label: 'Início',       path: '/' },
  { label: 'Catálogo',     path: '/catalog' },
  { label: 'Promoções',    path: '/catalog?sort=discount', icon: Tag },
  { label: 'Novidades',    path: '/catalog?sort=newest',   icon: Sparkles },
]

const CATEGORIES = [
  { label: 'Maquiagem',      emoji: '💄', path: '/catalog/maquiagem' },
  { label: 'Skincare',       emoji: '✨', path: '/catalog/skincare' },
  { label: 'Cabelo',         emoji: '💇', path: '/catalog/cabelo' },
  { label: 'Perfumes',       emoji: '🌸', path: '/catalog/perfumes' },
  { label: 'Corpo & Banho',  emoji: '🛁', path: '/catalog/corpo' },
  { label: 'Unhas',          emoji: '💅', path: '/catalog/unhas' },
  { label: 'Acessórios',     emoji: '👜', path: '/catalog/acessorios' },
  { label: 'Bem-estar',      emoji: '🌿', path: '/catalog/bem-estar' },
]

export default function Header() {
  const { isSignedIn } = useUser()
  const navigate  = useNavigate()
  const location  = useLocation()
  const { theme, toggleTheme } = useTheme()

  const itemCount  = useCartStore((s) => s.getItemCount())
  const openCart   = useCartStore((s) => s.openCart)

  const isMobileMenuOpen  = useUIStore((s) => s.isMobileMenuOpen)
  const toggleMobileMenu  = useUIStore((s) => s.toggleMobileMenu)

  const [scrolled,       setScrolled]       = useState(false)
  const [searchQuery,    setSearchQuery]     = useState('')
  const [searchFocused,  setSearchFocused]   = useState(false)
  const [catOpen,        setCatOpen]         = useState(false)

  const catRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (catRef.current && !catRef.current.contains(e.target as Node)) setCatOpen(false)
    }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) toggleMobileMenu()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchFocused(false)
    }
  }

  return (
    <>
      {/* Promo Bar */}
      <div className="promo-bar">
        🌸 Frete Grátis acima de R$99 &nbsp;·&nbsp; Parcele em 12x sem juros 💳 &nbsp;·&nbsp; Troca grátis em 30 dias ✨
      </div>

      {/* Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header__inner">

          {/* Logo */}
          <Link to="/" className="header__logo">
            <span className="gradient-text">Beleza</span>
            <span style={{ color: 'var(--gold)' }}>Store</span>
          </Link>

          {/* Search — desktop */}
          <form
            onSubmit={handleSearch}
            className="hide-mobile"
            style={{ flex: 1, maxWidth: 460, position: 'relative' }}
          >
            <div className="search-wrap">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Buscar produtos, marcas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{
                    position: 'absolute', right: 12, top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)', background: 'none',
                    border: 'none', cursor: 'pointer',
                  }}
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {/* Dropdown suggestions */}
            {searchFocused && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 8px)',
                left: 0, right: 0,
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-xl)',
                overflow: 'hidden',
                zIndex: 300,
                animation: 'fade-in-down 0.2s both',
              }}>
                <p style={{
                  padding: '10px 16px',
                  fontSize: '0.7rem', fontWeight: 700,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                  borderBottom: '1px solid var(--border)',
                }}>
                  Categorias Populares
                </p>
                {CATEGORIES.slice(0, 5).map((cat) => (
                  <button
                    key={cat.path}
                    type="button"
                    onClick={() => navigate(cat.path)}
                    style={{
                      width: '100%', textAlign: 'left',
                      padding: '10px 16px',
                      display: 'flex', alignItems: 'center', gap: 10,
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontSize: 'var(--text-sm)', color: 'var(--text-primary)',
                      fontFamily: 'var(--font-body)',
                      transition: 'background var(--ease-fast)',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'var(--rose-50)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                  >
                    <span>{cat.emoji}</span> {cat.label}
                  </button>
                ))}
              </div>
            )}
          </form>

          {/* Nav — desktop */}
          <nav className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--text-sm)', fontWeight: 500,
                  color: location.pathname === link.path ? 'var(--primary)' : 'var(--text-secondary)',
                  background: location.pathname === link.path ? 'var(--rose-50)' : 'transparent',
                  transition: 'all var(--ease-fast)',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  if (location.pathname !== link.path) {
                    e.currentTarget.style.color = 'var(--primary)'
                    e.currentTarget.style.background = 'var(--rose-50)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (location.pathname !== link.path) {
                    e.currentTarget.style.color = 'var(--text-secondary)'
                    e.currentTarget.style.background = 'transparent'
                  }
                }}
              >
                {link.label}
              </Link>
            ))}

            {/* Categorias dropdown */}
            <div ref={catRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setCatOpen(!catOpen)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 4,
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--text-sm)', fontWeight: 500,
                  color: 'var(--text-secondary)',
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                  transition: 'all var(--ease-fast)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--primary)'
                  e.currentTarget.style.background = 'var(--rose-50)'
                }}
                onMouseLeave={(e) => {
                  if (!catOpen) {
                    e.currentTarget.style.color = 'var(--text-secondary)'
                    e.currentTarget.style.background = 'transparent'
                  }
                }}
              >
                Categorias
                <ChevronDown
                  size={14}
                  style={{
                    transition: 'transform 0.2s',
                    transform: catOpen ? 'rotate(180deg)' : 'none',
                  }}
                />
              </button>

              {catOpen && (
                <div style={{
                  position: 'absolute',
                  top: 'calc(100% + 10px)',
                  left: '50%', transform: 'translateX(-50%)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-xl)',
                  boxShadow: 'var(--shadow-xl)',
                  padding: 12, zIndex: 300,
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 4, minWidth: 280,
                  animation: 'fade-in-down 0.2s both',
                }}>
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.path}
                      to={cat.path}
                      onClick={() => setCatOpen(false)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '8px 12px',
                        borderRadius: 'var(--radius-lg)',
                        fontSize: 'var(--text-sm)', fontWeight: 500,
                        color: 'var(--text-primary)',
                        textDecoration: 'none',
                        transition: 'all var(--ease-fast)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--rose-50)'
                        e.currentTarget.style.color = 'var(--primary)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'none'
                        e.currentTarget.style.color = 'var(--text-primary)'
                      }}
                    >
                      <span>{cat.emoji}</span> {cat.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 'auto' }}>

            {/* Theme toggle */}
            <button className="header__icon-btn" onClick={toggleTheme} title="Alternar tema">
              {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
            </button>

            {/* Search mobile */}
            <button
              className="header__icon-btn hide-desktop"
              onClick={() => navigate('/search')}
              style={{ display: 'flex' }}
            >
              <Search size={19} />
            </button>

            {/* Wishlist */}
            {isSignedIn && (
              <Link to="/wishlist" className="header__icon-btn hide-mobile" style={{ display: 'flex' }}>
                <Heart size={19} />
              </Link>
            )}

            {/* Cart */}
            <button className="header__icon-btn" onClick={openCart}>
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="header__badge">{itemCount > 99 ? '99+' : itemCount}</span>
              )}
            </button>

            {/* Auth */}
            {isSignedIn ? (
              <UserButton afterSignOutUrl="/" />
            ) : (
              <SignInButton mode="modal">
                <button
                  className="btn btn-primary btn-sm hide-mobile"
                  style={{ display: 'inline-flex', marginLeft: 4 }}
                >
                  <LogIn size={14} /> Entrar
                </button>
              </SignInButton>
            )}

            {/* Hamburger mobile */}
            <button
              className="header__icon-btn hide-desktop"
              onClick={toggleMobileMenu}
              style={{ display: 'flex' }}
            >
              {isMobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <>
            <div
              className="overlay"
              style={{ top: 'calc(var(--header-height) + var(--promo-bar-height))', zIndex: 150 }}
              onClick={toggleMobileMenu}
            />
            <div style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'var(--bg-card)',
              borderBottom: '1px solid var(--border)',
              zIndex: 160, maxHeight: '75vh', overflowY: 'auto',
              animation: 'fade-in-down 0.2s both',
            }}>
              {/* Search mobile */}
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
                <form onSubmit={handleSearch}>
                  <div className="search-wrap">
                    <Search size={15} className="search-icon" />
                    <input
                      type="text"
                      className="search-input"
                      placeholder="Buscar produtos..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </form>
              </div>

              {/* Links */}
              <div style={{ padding: '8px' }}>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '11px 16px', borderRadius: 'var(--radius-lg)',
                      fontWeight: 500, fontSize: '0.95rem',
                      color: 'var(--text-primary)', textDecoration: 'none',
                    }}
                  >
                    {link.icon && <link.icon size={17} style={{ color: 'var(--primary)' }} />}
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Categories */}
              <div style={{ padding: '8px', borderTop: '1px solid var(--border)' }}>
                <p style={{
                  padding: '6px 16px 10px',
                  fontSize: '0.7rem', fontWeight: 700,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                }}>
                  Categorias
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, padding: '0 8px' }}>
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.path}
                      to={cat.path}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '10px 12px', borderRadius: 'var(--radius-lg)',
                        fontSize: 'var(--text-sm)', color: 'var(--text-primary)',
                        background: 'var(--bg-subtle)', textDecoration: 'none',
                      }}
                    >
                      <span>{cat.emoji}</span> {cat.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Auth */}
              {!isSignedIn && (
                <div style={{ padding: '16px', borderTop: '1px solid var(--border)' }}>
                  <SignInButton mode="modal">
                    <button className="btn btn-primary w-full">
                      <LogIn size={16} /> Entrar / Cadastrar
                    </button>
                  </SignInButton>
                </div>
              )}
            </div>
          </>
        )}
      </header>
    </>
  )
}