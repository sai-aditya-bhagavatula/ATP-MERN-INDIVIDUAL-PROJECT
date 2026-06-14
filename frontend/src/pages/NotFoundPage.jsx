import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <Link to="/">
        Return Home
      </Link>
    </div>
  )
}

export default NotFoundPage
