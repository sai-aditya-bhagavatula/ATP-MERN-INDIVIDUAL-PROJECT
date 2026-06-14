import styles from './CrisisPanel.module.css'

function CrisisPanel() {
  return (
    <aside className={styles.panel}>
      <h3>
        Need Immediate Help?
      </h3>

      <p>
        If you are in crisis or feel unsafe,
        please contact emergency services
        or a trusted person immediately.
      </p>

      <div className={styles.resource}>
        <strong>Emergency</strong>
        <span>Dial local emergency services</span>
      </div>

      <div className={styles.resource}>
        <strong>Mental Health Support</strong>
        <span>
          Contact a licensed mental health
          professional
        </span>
      </div>

      <div className={styles.resource}>
        <strong>Trusted Contact</strong>
        <span>
          Reach out to a family member or
          friend
        </span>
      </div>

      <div className={styles.note}>
        You are not alone.
      </div>
    </aside>
  )
}

export default CrisisPanel
