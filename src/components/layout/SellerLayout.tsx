import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Package, ShoppingBag,
  Settings, ChevronLeft, Store
} from 'lucide-react'

const SELLER_NAV = [
  { icon: LayoutDashboard, label: 'Dashboard',  path: '/seller' },
  { icon: Package,         label: 'Produtos',   path: '/seller/products' },
  { icon: ShoppingBag,     label: 'Pedidos',    path: '/seller/orders' },
  { icon: Settings,        label: 'Configurações', path: '/seller/settings' },
]

export default function SellerLayout() {
  const navigate = useNavigate()

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-page)' }}>

      {/* Sidebar */}
      <aside style={{
        width: 'var(--sidebar-width)',
        background: 'var(--bg-card)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        padding: 'var(--space-6)',
        gap: 'var(--space-2)',
        position: 'fixed',
        top: 0, bottom: 0, left: 0,
        zIndex: 10,
        overflowY: 'auto',
      }}>
        {/* Logo */}
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.4rem',
          fontWeight: 700,
          marginBottom: 'var(--space-6)',
          paddingBottom: 'var(--space-6)',
          borderBottom: '1px solid var(--border)',
        }}>
          <span className="gradient-text">Beleza</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', display: 'block', fontFamily: 'var(--font-body)', fontWeight: 400 }}>
            Painel do Vendedor
          </span>
        </div>

        {/* Nav */}
        {SELLER_NAV.map(({ icon: Icon, label, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/seller'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
              padding: 'var(--space-3) var(--space-4)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--text-sm)',
              fontWeight: 500,
              textDecoration: 'none',
              transition: 'all var(--ease-fast)',
              background: isActive ? 'var(--rose-50)' : 'transparent',
              color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
              borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
            })}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}

        {/* Voltar à loja */}
        <button
          onClick={() => navigate('/')}
          style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
            padding: 'var(--space-3) var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--text-sm)', fontWeight: 500,
            color: 'var(--text-muted)', background: 'none',
            border: 'none', cursor: 'pointer',
            transition: 'all var(--ease-fast)',
            marginTop: 'auto',
            width: '100%', textAlign: 'left',
            fontFamily: 'var(--font-body)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--primary)'
            e.currentTarget.style.background = 'var(--rose-50)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--text-muted)'
            e.currentTarget.style.background = 'none'
          }}
        >
          <ChevronLeft size={16} />
          Voltar à Loja
        </button>
      </aside>

      {/* Content */}
      <div style={{ marginLeft: 'var(--sidebar-width)', flex: 1, padding: 'var(--space-8)' }}>
        <Outlet />
      </div>
    </div>
  )
}