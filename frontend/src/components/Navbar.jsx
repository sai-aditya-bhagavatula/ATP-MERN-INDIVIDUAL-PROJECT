import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

import styles from './Navbar.module.css'

function Navbar() {
  const navigate = useNavigate()

  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>
        MindSpace
      </div>

      <nav className={styles.links}>
  <Link to="/">Home</Link>

  <Link to="/new-post">
    New Post
  </Link>

  <Link to="/crisis">
    Crisis Help
  </Link>

  <Link to="/profile">
    Profile
  </Link>
</nav>

      <div className={styles.right}>
        <span className={styles.user}>
          {user?.username}
        </span>

        <button
          onClick={handleLogout}
          className={styles.logout}
        >
          Logout
        </button>
      </div>
    </header>
  )
}

export default Navbar
