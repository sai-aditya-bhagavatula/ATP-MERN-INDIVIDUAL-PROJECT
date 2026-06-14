import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'

import styles from './ProfilePage.module.css'

function ProfilePage() {
  const { user } = useAuth()

  return (
    <>
      <Navbar />

      <div className={styles.container}>
        <div className={styles.card}>
          <h1>Profile</h1>

          <div className={styles.row}>
            <span>Username</span>
            <strong>
              {user?.username}
            </strong>
          </div>

          <div className={styles.row}>
            <span>Email</span>
            <strong>
              {user?.email}
            </strong>
          </div>

          <div className={styles.row}>
            <span>User ID</span>
            <strong>
              {user?.id}
            </strong>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProfilePage
