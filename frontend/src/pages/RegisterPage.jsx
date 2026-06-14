import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useAuth } from '../context/AuthContext'

import styles from './Auth.module.css'

function RegisterPage() {
  const navigate = useNavigate()

  const { register } = useAuth()

  const [username, setUsername] =
    useState('')

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const [error, setError] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      await register(
        username,
        email,
        password
      )

      navigate('/')
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Registration failed.'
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
        <h1>Create Account</h1>

        <p className={styles.subtitle}>
          Join the community
        </p>

        {error && (
          <div className={styles.error}>
            {error}
          </div>
        )}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
          required
        />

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
            ? 'Creating Account...'
            : 'Register'}
        </button>

        <p className={styles.switchText}>
          Already have an account?
          <Link to="/login">
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}

export default RegisterPage

