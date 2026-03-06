import { Link, useLocation } from 'react-router-dom'
import { Home, Grid3X3, ShoppingBag, Heart, User } from 'lucide-react'
import { useCartStore } from '@stores/cartStore'

const NAV = [
  { icon: Home,        label: 'Início',    path: '/' },
  { icon: Grid3X3,     label: 'Catálogo',  path: '/catalog' },
  { icon: ShoppingBag, label: 'Carrinho',  path: null },
  { icon: Heart,       label: 'Favoritos', path: '/wishlist' },
  { icon: User,        label: 'Conta',     path: '/profile' },
]

export default function MobileNav({ onCartOpen }: { onCartOpen: () => void }) {
  const location  = useLocation()
  const itemCount = useCartStore((s) => s.getItemCount())

  return (
    <nav className="mobile-nav">
      {NAV.map(({ icon: Icon, label, path }) => {
        const isCart   = path === null
        const isActive = path ? location.pathname === path : false

        if (isCart) {
          return (
            <button
              key="cart"
              className={`mobile-nav__item ${isActive ? 'active' : ''}`}
              onClick={onCartOpen}
            >
              <div style={{ position: 'relative' }}>
                <Icon size={22} />
                {itemCount > 0 && (
                  <span style={{
                    position: 'absolute', top: -6, right: -8,
                    background: 'var(--primary)', color: 'white',
                    fontSize: '0.6rem', fontWeight: 700,
                    width: 16, height: 16,
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </div>
              {label}
            </button>
          )
        }

        return (
          <Link
            key={path}
            to={path!}
            className={`mobile-nav__item ${isActive ? 'active' : ''}`}
          >
            <Icon size={22} />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}