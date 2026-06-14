import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useAuth } from '../context/AuthContext'

import styles from './Auth.module.css'

function LoginPage() {
  const navigate = useNavigate()

  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      await login(email, password)

      navigate('/')
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Login failed.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.container}>
      <form
        className={styles.card}
        onSubmit={handleSubmit}
      >
        <h1>Welcome Back</h1>

        <p className={styles.subtitle}>
          Sign in to continue
        </p>

        {error && (
          <div className={styles.error}>
            {error}
          </div>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? 'Logging In...'
            : 'Login'}
        </button>

        <p className={styles.switchText}>
          Don't have an account?
          <Link to="/register">
            Register
          </Link>
        </p>
      </form>
    </div>
  )
}

export default LoginPage
