import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <div className="page-content flex-center" style={{ minHeight: '80vh', flexDirection: 'column', gap: '1rem' }}>
      <h1 className="gradient-text" style={{ fontSize: '6rem', fontFamily: 'var(--font-display)' }}>404</h1>
      <p style={{ color: 'var(--text-muted)' }}>Página não encontrada</p>
      <Link to="/" className="btn btn-primary">Voltar ao Início</Link>
    </div>
  )
}