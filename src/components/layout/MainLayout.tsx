import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import MobileNav from './MobileNav'
import { useCartStore } from '@stores/cartStore'
import CartDrawer from '@components/cart/CartDrawer'

export default function MainLayout() {
  const openCart  = useCartStore((s) => s.openCart)
  const isCartOpen = useCartStore((s) => s.isOpen)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer />
      <MobileNav onCartOpen={openCart} />
      {isCartOpen && <CartDrawer />}
    </div>
  )
}