import { type FormEvent, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

type LocationState = {
  from?: string
}

export function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as LocationState | null)?.from ?? '/dashboard'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    const success = login(username, password)

    if (!success) {
      setError('Kullanici adi en az 3, sifre en az 4 karakter olmali.')
      return
    }

    navigate(from, { replace: true })
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <main className="page">
      <section className="card auth-card">
        <h1>Paraparat Giris</h1>
        <p>Devam etmek icin giris yapin.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="username">Kullanici Adi</label>
          <input
            id="username"
            name="username"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="ornek.kullanici"
          />

          <label htmlFor="password">Sifre</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••"
          />

          {error ? <p className="error">{error}</p> : null}

          <button type="submit">Giris Yap</button>
        </form>

        <small>
          Demo icin herhangi bir kullanici adi + sifre kombinasyonu kullanabilirsiniz.
          <br />
          Kurallar: kullanici adi {'>='} 3, sifre {'>='} 4
        </small>

        <Link to="/dashboard">Dashboard dene</Link>
      </section>
    </main>
  )
}
