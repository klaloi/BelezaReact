import { useNavigate } from 'react-router-dom'
import {
  ArrowRight, Sparkles, TrendingUp,
  Star, Zap, Gift
} from 'lucide-react'

// ─── Données mock (seront remplacées par Firestore) ───
const CATEGORIES = [
  { emoji: '💄', label: 'Maquiagem',     path: '/catalog/maquiagem',  color: '#F2789A' },
  { emoji: '✨', label: 'Skincare',      path: '/catalog/skincare',   color: '#C9963F' },
  { emoji: '💇', label: 'Cabelo',        path: '/catalog/cabelo',     color: '#9B59B6' },
  { emoji: '🌸', label: 'Perfumes',      path: '/catalog/perfumes',   color: '#E8547A' },
  { emoji: '🛁', label: 'Corpo & Banho', path: '/catalog/corpo',      color: '#2ECC71' },
  { emoji: '💅', label: 'Unhas',         path: '/catalog/unhas',      color: '#E74C3C' },
  { emoji: '👜', label: 'Acessórios',    path: '/catalog/acessorios', color: '#F39C12' },
  { emoji: '🌿', label: 'Bem-estar',     path: '/catalog/bem-estar',  color: '#27AE60' },
]

const MOCK_PRODUCTS = [
  { id: '1', name: 'Base Líquida HD Cobertura Total',        price: 89.90, originalPrice: 129.90, image: 'https://placehold.co/300x400/F9E4EC/E8547A?text=Base+HD',        rating: 4.8, sold: 1240, category: 'Maquiagem' },
  { id: '2', name: 'Sérum Vitamina C Iluminador Anti-idade', price: 149.90, originalPrice: 199.90, image: 'https://placehold.co/300x400/FDF8EF/C9963F?text=Sérum+Vit+C',   rating: 4.9, sold: 890,  category: 'Skincare' },
  { id: '3', name: 'Paleta de Sombras 18 Cores Nude',        price: 64.90, originalPrice: 99.90,  image: 'https://placehold.co/300x400/F5EDE3/A67830?text=Paleta+Nude',    rating: 4.7, sold: 2100, category: 'Maquiagem' },
  { id: '4', name: 'Perfume Floral Rose Gold 100ml',         price: 249.90, originalPrice: 320.00, image: 'https://placehold.co/300x400/FDE3EB/C93B62?text=Perfume+Rose',  rating: 4.9, sold: 560,  category: 'Perfumes' },
  { id: '5', name: 'Hidratante Corporal Manteiga de Karité', price: 45.90, originalPrice: 69.90,  image: 'https://placehold.co/300x400/D5F5E3/27AE60?text=Hidratante',     rating: 4.6, sold: 3200, category: 'Corpo' },
  { id: '6', name: 'Máscara Capilar Nutrição Profunda',      price: 39.90, originalPrice: 59.90,  image: 'https://placehold.co/300x400/F2EFF8/5C5268?text=Máscara+Cap',    rating: 4.5, sold: 1800, category: 'Cabelo' },
  { id: '7', name: 'Lip Gloss Volumoso Cor de Rosa',         price: 28.90, originalPrice: 44.90,  image: 'https://placehold.co/300x400/FDE3EB/E8547A?text=Lip+Gloss',      rating: 4.8, sold: 4200, category: 'Maquiagem' },
  { id: '8', name: 'Protetor Solar FPS 60 Facial Sérum',     price: 79.90, originalPrice: 110.00, image: 'https://placehold.co/300x400/FDF8EF/C9963F?text=Protetor+Solar', rating: 4.9, sold: 2800, category: 'Skincare' },
  { id: '9', name: 'Contorno e Iluminador Duo Compacto',     price: 54.90, originalPrice: 79.90,  image: 'https://placehold.co/300x400/F9E4EC/C93B62?text=Contorno',       rating: 4.7, sold: 980,  category: 'Maquiagem' },
  { id: '10',name: 'Óleo Capilar Argan Reparador',           price: 34.90, originalPrice: 54.90,  image: 'https://placehold.co/300x400/FDF8EF/A67830?text=Óleo+Argan',     rating: 4.6, sold: 1560, category: 'Cabelo' },
]

const BANNERS = [
  {
    title: 'Nova Coleção',
    subtitle: 'Verão 2025',
    desc: 'Descubra as tendências de beleza da temporada com até 40% OFF',
    cta: 'Explorar Coleção',
    path: '/catalog?sort=newest',
    gradient: 'linear-gradient(135deg, #FDE3EB 0%, #F5EDE3 50%, #FDF8EF 100%)',
    accent: '#E8547A',
    emoji: '🌸',
  },
  {
    title: 'Skincare Glow',
    subtitle: 'Pele Radiante',
    desc: 'Os melhores seruns e hidratantes para uma pele iluminada',
    cta: 'Ver Skincare',
    path: '/catalog/skincare',
    gradient: 'linear-gradient(135deg, #FDF8EF 0%, #F5EDE3 50%, #FDE3EB 100%)',
    accent: '#C9963F',
    emoji: '✨',
  },
]

const BRANDS = ['Maybelline', 'L\'Oréal', 'NYX', 'MAC', 'Fenty', 'Charlotte', 'Urban Decay', 'Too Faced']

export default function Home() {
  const navigate = useNavigate()

  const discount = (orig: number, curr: number) =>
    Math.round(((orig - curr) / orig) * 100)

  return (
    <div className="page-content">

      {/* ── HERO ─────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg, var(--rose-50) 0%, var(--nude) 40%, var(--gold-50) 100%)',
        padding: 'var(--space-16) 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', width: 500, height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232,84,122,0.10) 0%, transparent 70%)',
          top: -200, right: -100, pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', width: 350, height: 350,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,150,63,0.08) 0%, transparent 70%)',
          bottom: -150, left: -50, pointerEvents: 'none',
        }} />

        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 'var(--space-8)',
            alignItems: 'center',
          }}>
            {/* Text */}
            <div style={{ maxWidth: 560 }} className="animate-fade-in-up">
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'var(--rose-100)', borderRadius: 'var(--radius-full)',
                padding: '6px 16px', marginBottom: 'var(--space-4)',
              }}>
                <Sparkles size={14} style={{ color: 'var(--primary)' }} />
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Nova Coleção Disponível
                </span>
              </div>

              <h1 style={{ marginBottom: 'var(--space-4)', lineHeight: 1.1 }}>
                Sua Beleza,{' '}
                <span className="gradient-text-animated">Seu Estilo</span>
              </h1>

              <p style={{
                fontSize: 'var(--text-lg)', color: 'var(--text-secondary)',
                marginBottom: 'var(--space-8)', maxWidth: 440, lineHeight: 1.7,
              }}>
                Descubra os melhores produtos de beleza com entrega rápida,
                preços incríveis e qualidade garantida para você.
              </p>

              <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => navigate('/catalog')}
                >
                  Explorar Produtos
                  <ArrowRight size={18} />
                </button>
                <button
                  className="btn btn-outline btn-lg"
                  onClick={() => navigate('/catalog?sort=discount')}
                >
                  <Zap size={16} />
                  Ver Promoções
                </button>
              </div>

              {/* Stats */}
              <div style={{
                display: 'flex', gap: 'var(--space-8)',
                marginTop: 'var(--space-10)',
                paddingTop: 'var(--space-8)',
                borderTop: '1px solid var(--border)',
              }}>
                {[
                  { value: '50K+', label: 'Produtos' },
                  { value: '200K+', label: 'Clientes' },
                  { value: '4.9★', label: 'Avaliação' },
                ].map(({ value, label }) => (
                  <div key={label}>
                    <p style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-2xl)',
                      fontWeight: 700,
                      color: 'var(--primary)',
                      lineHeight: 1,
                    }}>
                      {value}
                    </p>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image grid */}
            <div
              className="animate-fade-in-up delay-200"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 12,
                maxWidth: 400,
                margin: '0 auto',
              }}
            >
              {MOCK_PRODUCTS.slice(0, 4).map((p, i) => (
                <div
                  key={p.id}
                  onClick={() => navigate(`/product/${p.id}`)}
                  style={{
                    borderRadius: 'var(--radius-xl)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transform: i % 2 === 1 ? 'translateY(20px)' : 'none',
                    transition: 'transform 0.3s',
                    boxShadow: 'var(--shadow-lg)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = i % 2 === 1
                      ? 'translateY(14px) scale(1.03)'
                      : 'scale(1.03)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = i % 2 === 1 ? 'translateY(20px)' : 'none'
                  }}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ───────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Categorias</h2>
            </div>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => navigate('/catalog')}
              style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 4 }}
            >
              Ver todas <ArrowRight size={14} />
            </button>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--space-3)',
          }}>
            {CATEGORIES.map(({ emoji, label, path, color }, i) => (
              <button
                key={label}
                onClick={() => navigate(path)}
                className={`animate-fade-in-up delay-${Math.min(i * 100, 500)}`}
                style={{
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', gap: 10,
                  padding: 'var(--space-4) var(--space-3)',
                  background: 'var(--bg-card)',
                  border: '2px solid var(--border)',
                  borderRadius: 'var(--radius-xl)',
                  cursor: 'pointer',
                  transition: 'all var(--ease-base)',
                  fontFamily: 'var(--font-body)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = color
                  e.currentTarget.style.background = `${color}15`
                  e.currentTarget.style.transform = 'translateY(-3px)'
                  e.currentTarget.style.boxShadow = `0 8px 24px ${color}30`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background = 'var(--bg-card)'
                  e.currentTarget.style.transform = 'none'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <span style={{ fontSize: '1.8rem' }}>{emoji}</span>
                <span style={{
                  fontSize: 'var(--text-xs)', fontWeight: 600,
                  color: 'var(--text-primary)', textAlign: 'center',
                  lineHeight: 1.3,
                }}>
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── BANNERS PROMO ────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-4)' }}>
            {BANNERS.map((b) => (
              <div
                key={b.title}
                onClick={() => navigate(b.path)}
                style={{
                  background: b.gradient,
                  borderRadius: 'var(--radius-2xl)',
                  padding: 'var(--space-10) var(--space-8)',
                  cursor: 'pointer',
                  border: `1px solid ${b.accent}20`,
                  transition: 'all var(--ease-base)',
                  position: 'relative', overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = `0 12px 40px ${b.accent}25`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <span style={{ fontSize: '2.5rem' }}>{b.emoji}</span>
                  <p style={{
                    fontSize: 'var(--text-xs)', fontWeight: 700,
                    color: b.accent, textTransform: 'uppercase',
                    letterSpacing: '0.1em', marginTop: 8,
                  }}>
                    {b.subtitle}
                  </p>
                  <h3 style={{ fontFamily: 'var(--font-display)', marginTop: 4, marginBottom: 8 }}>
                    {b.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', maxWidth: 280, marginBottom: 20 }}>
                    {b.desc}
                  </p>
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ background: b.accent, borderColor: b.accent }}
                  >
                    {b.cta} <ArrowRight size={14} />
                  </button>
                </div>
                {/* Deco */}
                <div style={{
                  position: 'absolute', right: -20, top: -20,
                  width: 180, height: 180, borderRadius: '50%',
                  background: `${b.accent}12`,
                  pointerEvents: 'none',
                }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRENDING PRODUCTS ────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <TrendingUp size={20} style={{ color: 'var(--primary)' }} />
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--primary)', fontWeight: 600 }}>
                  Mais Vendidos
                </span>
              </div>
              <h2>Em Alta Agora</h2>
            </div>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => navigate('/catalog?sort=popular')}
            >
              Ver Todos <ArrowRight size={14} />
            </button>
          </div>

          <div className="product-grid">
            {MOCK_PRODUCTS.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                onNavigate={() => navigate(`/product/${product.id}`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── FLASH SALE BANNER ────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, var(--rose-dark) 0%, var(--rose) 50%, var(--gold) 100%)',
            borderRadius: 'var(--radius-2xl)',
            padding: 'var(--space-12) var(--space-8)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
                <Zap size={20} color="white" fill="white" />
                <span style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 700, fontSize: 'var(--text-sm)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Flash Sale
                </span>
                <Zap size={20} color="white" fill="white" />
              </div>
              <h2 style={{ color: 'white', marginBottom: 8 }}>
                Até <span style={{ fontStyle: 'italic' }}>60% OFF</span>
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 24, fontSize: 'var(--text-lg)' }}>
                Ofertas relâmpago por tempo limitado
              </p>
              <button
                className="btn btn-lg"
                style={{
                  background: 'white',
                  color: 'var(--rose-dark)',
                  fontWeight: 700,
                }}
                onClick={() => navigate('/catalog?sort=discount')}
              >
                <Gift size={18} />
                Aproveitar Agora
              </button>
            </div>
            {/* Decorations */}
            {[
              { size: 200, top: -80, right: -60, opacity: 0.15 },
              { size: 150, bottom: -60, left: -40, opacity: 0.10 },
            ].map((d, i) => (
              <div key={i} style={{
                position: 'absolute',
                width: d.size, height: d.size,
                borderRadius: '50%',
                background: 'white',
                opacity: d.opacity,
                top: d.top, bottom: d.bottom,
                right: d.right, left: d.left,
                pointerEvents: 'none',
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── NEW ARRIVALS ─────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <Sparkles size={20} style={{ color: 'var(--gold)' }} />
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gold)', fontWeight: 600 }}>
                  Acabou de Chegar
                </span>
              </div>
              <h2>Novidades</h2>
            </div>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => navigate('/catalog?sort=newest')}
            >
              Ver Todas <ArrowRight size={14} />
            </button>
          </div>

          <div className="product-grid">
            {[...MOCK_PRODUCTS].reverse().slice(0, 5).map((product, i) => (
              <ProductCard
                key={product.id + '-new'}
                product={product}
                index={i}
                isNew
                onNavigate={() => navigate(`/product/${product.id}`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── BRANDS ───────────────────────────── */}
      <section className="section-sm" style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p style={{
            textAlign: 'center', fontSize: 'var(--text-xs)',
            fontWeight: 700, color: 'var(--text-muted)',
            textTransform: 'uppercase', letterSpacing: '0.1em',
            marginBottom: 'var(--space-6)',
          }}>
            Marcas que você ama
          </p>
          <div style={{
            display: 'flex', flexWrap: 'wrap',
            justifyContent: 'center', gap: 'var(--space-3)',
          }}>
            {BRANDS.map((brand) => (
              <button
                key={brand}
                onClick={() => navigate(`/catalog?brand=${brand}`)}
                style={{
                  padding: 'var(--space-2) var(--space-5)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--bg-page)',
                  fontSize: 'var(--text-sm)', fontWeight: 500,
                  color: 'var(--text-secondary)',
                  cursor: 'pointer', transition: 'all var(--ease-base)',
                  fontFamily: 'var(--font-body)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary)'
                  e.currentTarget.style.color = 'var(--primary)'
                  e.currentTarget.style.background = 'var(--rose-50)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.color = 'var(--text-secondary)'
                  e.currentTarget.style.background = 'var(--bg-page)'
                }}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <Star size={18} style={{ color: 'var(--gold)', fill: 'var(--gold)' }} />
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gold)', fontWeight: 600 }}>
                  O que dizem sobre nós
                </span>
              </div>
              <h2>Avaliações</h2>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: 'var(--space-4)',
          }}>
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className={`card card-flat animate-fade-in-up delay-${i * 100}`}
              >
                <div className="card-body">
                  {/* Stars */}
                  <div style={{ display: 'flex', gap: 2, marginBottom: 12 }}>
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        size={14}
                        style={{
                          color: 'var(--gold)',
                          fill: j < t.rating ? 'var(--gold)' : 'none',
                        }}
                      />
                    ))}
                  </div>
                  <p style={{
                    fontSize: 'var(--text-sm)', color: 'var(--text-secondary)',
                    lineHeight: 1.7, marginBottom: 16, fontStyle: 'italic',
                  }}>
                    "{t.comment}"
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 36, height: 36,
                      borderRadius: 'var(--radius-full)',
                      background: `${t.color}20`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1rem',
                    }}>
                      {t.avatar}
                    </div>
                    <div>
                      <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{t.name}</p>
                      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{t.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

// ─── Testimonials data ─────────────────────────
const TESTIMONIALS = [
  {
    name: 'Ana Carolina',
    location: 'São Paulo, SP',
    rating: 5,
    comment: 'Produtos incríveis! Recebi meu pedido em 2 dias e a qualidade superou minhas expectativas. Já fiz meu segundo pedido!',
    avatar: '👩',
    color: '#E8547A',
  },
  {
    name: 'Juliana Matos',
    location: 'Rio de Janeiro, RJ',
    rating: 5,
    comment: 'A BelezaStore é simplesmente a melhor! Variedade enorme, preços ótimos e atendimento excepcional. Recomendo para todas!',
    avatar: '💁',
    color: '#C9963F',
  },
  {
    name: 'Fernanda Lima',
    location: 'Belo Horizonte, MG',
    rating: 5,
    comment: 'Finalmente encontrei todos os meus produtos favoritos em um só lugar. O site é lindo e super fácil de usar!',
    avatar: '🌸',
    color: '#9B59B6',
  },
]

// ─── ProductCard component ─────────────────────
function ProductCard({
  product, index, isNew = false, onNavigate,
}: {
  product: typeof MOCK_PRODUCTS[0]
  index: number
  isNew?: boolean
  onNavigate: () => void
}) {
  const disc = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  return (
    <div
      className={`product-card animate-fade-in-up`}
      style={{ animationDelay: `${index * 60}ms` }}
      onClick={onNavigate}
    >
      {/* Image */}
      <div className="product-card__img-wrap">
        <img src={product.image} alt={product.name} className="product-card__img" />

        {/* Badge */}
        {isNew ? (
          <span className="product-card__badge product-card__badge--new">NOVO</span>
        ) : disc > 0 ? (
          <span className="product-card__badge product-card__badge--sale">-{disc}%</span>
        ) : null}

        {/* Actions */}
        <div className="product-card__actions">
          <button className="product-card__action-btn" title="Adicionar aos favoritos">
            ♡
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="product-card__info">
        <p className="product-card__seller">{product.category}</p>
        <p className="product-card__name">{product.name}</p>

        {/* Rating */}
        <div className="product-card__rating">
          <Star size={11} style={{ color: 'var(--gold)', fill: 'var(--gold)' }} />
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{product.rating}</span>
          <span>· {product.sold.toLocaleString('pt-BR')} vendidos</span>
        </div>

        {/* Price */}
        <div className="product-card__price-wrap">
          <span className="product-card__price">
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
          </span>
          <span className="product-card__price-old">
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.originalPrice)}
          </span>
          {disc > 0 && (
            <span className="product-card__discount">-{disc}%</span>
          )}
        </div>

        {/* Add to cart */}
        <button
          className="product-card__add"
          onClick={(e) => {
            e.stopPropagation()
          }}
        >
          + Adicionar ao Carrinho
        </button>
      </div>
    </div>
  )
}