import { useNavigate } from 'react-router-dom'
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, Package } from 'lucide-react'
import { useCartStore } from '@stores/cartStore'
import { useApp } from '@contexts/AppContext'
import type { CartItem } from '@/types/index'

export default function CartDrawer() {
  const navigate      = useNavigate()
  const { formatPrice } = useApp()

  const items         = useCartStore((s) => s.items)
  const closeCart     = useCartStore((s) => s.closeCart)
  const removeItem    = useCartStore((s) => s.removeItem)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const getSubtotal   = useCartStore((s) => s.getSubtotal)

  const subtotal = getSubtotal()
  const shipping = subtotal >= 99 ? 0 : 12.9
  const total    = subtotal + shipping

  return (
    <>
      <div className="overlay" onClick={closeCart} />

      <div className="drawer">
        {/* Header */}
        <div className="drawer__header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 'var(--radius-full)',
              background: 'var(--rose-100)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <ShoppingBag size={17} style={{ color: 'var(--primary)' }} />
            </div>
            <div>
              <h3 style={{ fontSize: 'var(--text-lg)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                Meu Carrinho
              </h3>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                {items.length === 0 ? 'Vazio' : `${items.reduce((s, i) => s + i.quantity, 0)} itens`}
              </p>
            </div>
          </div>
          <button className="header__icon-btn" onClick={closeCart}>
            <X size={19} />
          </button>
        </div>

        {/* Body */}
        <div className="drawer__body">
          {items.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">
                <ShoppingBag size={32} />
              </div>
              <h3 className="empty-state__title">Carrinho vazio</h3>
              <p className="empty-state__desc">Explore nossos produtos incríveis!</p>
              <button
                className="btn btn-primary"
                onClick={() => { closeCart(); navigate('/catalog') }}
              >
                Explorar Produtos
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

              {/* Frete indicator */}
              {subtotal < 99 ? (
                <div style={{
                  background: 'var(--rose-50)', borderRadius: 'var(--radius-lg)',
                  padding: '10px 14px', fontSize: '0.8rem',
                  color: 'var(--rose-dark)',
                  display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  <Package size={14} />
                  Faltam <strong style={{ margin: '0 3px' }}>{formatPrice(99 - subtotal)}</strong> para frete grátis!
                </div>
              ) : (
                <div style={{
                  background: 'var(--success-light)', borderRadius: 'var(--radius-lg)',
                  padding: '10px 14px', fontSize: '0.8rem',
                  color: '#1E6E45',
                  display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  <Package size={14} />
                  🎉 Você ganhou <strong style={{ margin: '0 3px' }}>frete grátis!</strong>
                </div>
              )}

              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onRemove={() => removeItem(item.id)}
                  onUpdateQty={(qty) => updateQuantity(item.id, qty)}
                  formatPrice={formatPrice}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="drawer__footer">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                <span>Frete</span>
                <span style={{ color: shipping === 0 ? 'var(--success)' : undefined }}>
                  {shipping === 0 ? 'Grátis 🎉' : formatPrice(shipping)}
                </span>
              </div>
              <div className="divider" style={{ margin: '4px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 'var(--text-lg)' }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary)' }}>{formatPrice(total)}</span>
              </div>
            </div>

            <button
              className="btn btn-primary btn-lg w-full"
              onClick={() => { closeCart(); navigate('/checkout') }}
            >
              Finalizar Compra <ArrowRight size={17} />
            </button>
            <button
              className="btn btn-ghost w-full"
              style={{ marginTop: 8, fontSize: 'var(--text-sm)' }}
              onClick={closeCart}
            >
              Continuar Comprando
            </button>
          </div>
        )}
      </div>
    </>
  )
}

/* ─── CartItemRow ──────────────────────────── */
function CartItemRow({
  item, onRemove, onUpdateQty, formatPrice,
}: {
  item: CartItem
  onRemove: () => void
  onUpdateQty: (qty: number) => void
  formatPrice: (n: number) => string
}) {
  return (
    <div style={{
      display: 'flex', gap: 12,
      padding: 12,
      background: 'var(--bg-subtle)',
      borderRadius: 'var(--radius-xl)',
    }}>
      {/* Image */}
      <div style={{
        width: 72, height: 88,
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden', flexShrink: 0,
        background: 'var(--nude)',
      }}>
        <img
          src={item.image || 'https://placehold.co/72x88/F5EDE3/C9963F?text=Produto'}
          alt={item.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          fontSize: '0.8rem', fontWeight: 600,
          lineHeight: 1.3,
          display: '-webkit-box', WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical', overflow: 'hidden',
          color: 'var(--text-primary)',
        }}>
          {item.name}
        </p>

        {item.selectedVariants && Object.keys(item.selectedVariants).length > 0 && (
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 4 }}>
            {Object.entries(item.selectedVariants).map(([k, v]) => (
              <span key={k} className="badge badge-gray" style={{ fontSize: '0.6rem' }}>
                {k}: {v}
              </span>
            ))}
          </div>
        )}

        <p style={{ color: 'var(--primary)', fontWeight: 700, marginTop: 6, fontSize: '0.95rem' }}>
          {formatPrice(item.price)}
        </p>

        {/* Qty + remove */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
          <div style={{
            display: 'flex', alignItems: 'center',
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--border)',
            overflow: 'hidden',
          }}>
            <button
              onClick={() => onUpdateQty(item.quantity - 1)}
              style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
            >
              <Minus size={11} />
            </button>
            <span style={{ minWidth: 24, textAlign: 'center', fontSize: '0.8rem', fontWeight: 600 }}>
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQty(item.quantity + 1)}
              style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)' }}
            >
              <Plus size={11} />
            </button>
          </div>

          <button
            onClick={onRemove}
            style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', padding: 4, borderRadius: 'var(--radius-md)', transition: 'all 0.15s' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--error)'; e.currentTarget.style.background = 'var(--error-light)' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'none' }}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}