import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Instagram, Youtube, Facebook,
  Mail, Phone, MapPin, Heart,
  Send, Truck, RotateCcw, Shield, CreditCard, ChevronRight
} from 'lucide-react'
import toast from 'react-hot-toast'

const LINKS = {
  loja: [
    { label: 'Novidades',      path: '/catalog?sort=newest' },
    { label: 'Promoções',      path: '/catalog?sort=discount' },
    { label: 'Maquiagem',      path: '/catalog/maquiagem' },
    { label: 'Skincare',       path: '/catalog/skincare' },
    { label: 'Perfumes',       path: '/catalog/perfumes' },
    { label: 'Cabelo',         path: '/catalog/cabelo' },
  ],
  conta: [
    { label: 'Minha Conta',    path: '/profile' },
    { label: 'Meus Pedidos',   path: '/orders' },
    { label: 'Favoritos',      path: '/wishlist' },
    { label: 'Seja Vendedor',  path: '/seller' },
  ],
  ajuda: [
    { label: 'Central de Ajuda',    path: '#' },
    { label: 'Política de Troca',   path: '#' },
    { label: 'Prazo de Entrega',    path: '#' },
    { label: 'Privacidade (LGPD)',  path: '#' },
    { label: 'Termos de Uso',       path: '#' },
  ],
}

const SOCIAL = [
  { icon: Instagram, href: '#', color: '#E1306C' },
  { icon: Youtube,   href: '#', color: '#FF0000' },
  { icon: Facebook,  href: '#', color: '#1877F2' },
]

const PERKS = [
  { icon: Truck,       title: 'Frete Grátis',   sub: 'acima de R$ 99' },
  { icon: RotateCcw,   title: 'Troca Fácil',    sub: 'em até 30 dias' },
  { icon: Shield,      title: 'Compra Segura',  sub: '100% protegida' },
  { icon: CreditCard,  title: '12x sem juros',  sub: 'no cartão' },
]

export default function Footer() {
  const [email,   setEmail]   = useState('')
  const [loading, setLoading] = useState(false)

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    toast.success('🎉 Inscrita com sucesso! Bem-vinda à família BelezaStore!')
    setEmail('')
    setLoading(false)
  }

  return (
    <footer style={{ background: 'var(--gray-900)', color: 'white' }}>

      {/* Perks bar */}
      <div style={{
        background: 'linear-gradient(135deg, var(--rose-dark), var(--rose), var(--gold))',
        padding: '20px 0',
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 16,
          }}>
            {PERKS.map(({ icon: Icon, title, sub }) => (
              <div key={title} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 40, height: 40,
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(255,255,255,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={18} color="white" />
                </div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: '0.875rem', lineHeight: 1.2 }}>{title}</p>
                  <p style={{ fontSize: '0.75rem', opacity: 0.85 }}>{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="container" style={{ padding: '56px var(--space-4)' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: 48,
        }}>

          {/* Brand + Newsletter */}
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.8rem', fontWeight: 700,
              marginBottom: 12,
              background: 'linear-gradient(135deg, var(--rose-light), var(--gold-light))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              BelezaStore
            </div>
            <p style={{
              color: 'rgba(255,255,255,0.55)',
              fontSize: '0.875rem', lineHeight: 1.7,
              marginBottom: 24, maxWidth: 320,
            }}>
              O seu destino de beleza favorito. Produtos originais, preços incríveis e entrega rápida para todo o Brasil.
            </p>

            {/* Newsletter */}
            <p style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: 10, color: 'rgba(255,255,255,0.85)' }}>
              💌 Receba ofertas exclusivas
            </p>
            <form onSubmit={handleNewsletter} style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                style={{
                  flex: 1, padding: '10px 14px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 'var(--radius-full)',
                  color: 'white', fontSize: '0.875rem',
                  outline: 'none', fontFamily: 'var(--font-body)',
                }}
              />
              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: '10px 18px',
                  background: 'linear-gradient(135deg, var(--rose), var(--rose-dark))',
                  border: 'none', borderRadius: 'var(--radius-full)',
                  color: 'white', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 6,
                  fontSize: '0.875rem', fontWeight: 600,
                  fontFamily: 'var(--font-body)',
                  opacity: loading ? 0.7 : 1,
                  transition: 'opacity 0.2s',
                }}
              >
                <Send size={14} />
                {loading ? '...' : 'OK'}
              </button>
            </form>

            {/* Social */}
            <div style={{ display: 'flex', gap: 10 }}>
              {SOCIAL.map(({ icon: Icon, href, color }) => (
                
                  key={href + color}
                  href={href}
                  style={{
                    width: 38, height: 38,
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.65)',
                    transition: 'all 0.2s',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = color
                    e.currentTarget.style.borderColor = color
                    e.currentTarget.style.color = 'white'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                    e.currentTarget.style.color = 'rgba(255,255,255,0.65)'
                    e.currentTarget.style.transform = 'none'
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
            <FooterGroup title="Loja"        links={LINKS.loja} />
            <FooterGroup title="Minha Conta" links={LINKS.conta} />
            <FooterGroup title="Ajuda"       links={LINKS.ajuda} />
          </div>

          {/* Contact */}
          <div>
            <p style={{
              fontSize: '0.8rem', fontWeight: 700, marginBottom: 14,
              color: 'rgba(255,255,255,0.85)',
              textTransform: 'uppercase', letterSpacing: '0.08em',
            }}>
              Contato
            </p>
            {[
              { icon: Mail,   text: 'contato@belezastore.com.br' },
              { icon: Phone,  text: '(11) 9 9999-9999' },
              { icon: MapPin, text: 'São Paulo, SP — Brasil' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                color: 'rgba(255,255,255,0.55)',
                fontSize: '0.875rem', marginBottom: 10,
              }}>
                <Icon size={14} style={{ color: 'var(--rose-light)', flexShrink: 0 }} />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '18px 0' }}>
        <div className="container" style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 12,
        }}>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>
            © 2025 BelezaStore. Todos os direitos reservados.
          </p>
          <div style={{ display: 'flex', gap: 6 }}>
            {['VISA', 'MASTER', 'AMEX', 'PIX', 'BOLETO'].map((p) => (
              <span key={p} style={{
                background: 'rgba(255,255,255,0.1)',
                borderRadius: 4, padding: '3px 8px',
                fontSize: '0.6rem', fontWeight: 700,
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: '0.04em',
              }}>
                {p}
              </span>
            ))}
          </div>
          <p style={{
            fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)',
            display: 'flex', alignItems: 'center', gap: 4,
          }}>
            Feito com <Heart size={11} style={{ color: 'var(--rose-light)', fill: 'var(--rose-light)' }} /> no Brasil
          </p>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (min-width: 768px) {
          .footer-perks  { grid-template-columns: repeat(4,1fr) !important; }
          .footer-main   { grid-template-columns: 1.4fr 2fr 0.8fr !important; }
        }
      `}</style>
    </footer>
  )
}

function FooterGroup({ title, links }: { title: string; links: { label: string; path: string }[] }) {
  return (
    <div>
      <p style={{
        fontSize: '0.8rem', fontWeight: 700, marginBottom: 14,
        color: 'rgba(255,255,255,0.85)',
        textTransform: 'uppercase', letterSpacing: '0.08em',
      }}>
        {title}
      </p>
      <ul style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {links.map(({ label, path }) => (
          <li key={label}>
            <Link
              to={path}
              style={{
                color: 'rgba(255,255,255,0.45)',
                fontSize: '0.875rem', textDecoration: 'none',
                display: 'flex', alignItems: 'center', gap: 4,
                transition: 'all 0.15s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--rose-light)'
                e.currentTarget.style.paddingLeft = '4px'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(255,255,255,0.45)'
                e.currentTarget.style.paddingLeft = '0'
              }}
            >
              <ChevronRight size={11} style={{ opacity: 0.35 }} />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}