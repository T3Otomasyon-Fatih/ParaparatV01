import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export function DashboardPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <main className="page">
      <section className="card dashboard-card">
        <header className="dashboard-header">
          <div>
            <h1>Paraparat Dashboard</h1>
            <p>Hos geldin, {user?.username ?? 'Kullanici'}.</p>
          </div>
          <button type="button" onClick={handleLogout}>
            Cikis Yap
          </button>
        </header>

        <section className="stats-grid" aria-label="Ozet kartlari">
          <article className="stat-card">
            <h2>Bakiye</h2>
            <p>TRY 142,580.00</p>
          </article>
          <article className="stat-card">
            <h2>Bekleyen Islem</h2>
            <p>7</p>
          </article>
          <article className="stat-card">
            <h2>Bugunku Hacim</h2>
            <p>TRY 38,200.00</p>
          </article>
        </section>
      </section>
    </main>
  )
}
