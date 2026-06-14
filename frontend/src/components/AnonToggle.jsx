import styles from './AnonToggle.module.css'

function AnonToggle({
  checked,
  onChange
}) {
  return (
    <div className={styles.container}>
      <label className={styles.label}>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) =>
            onChange(e.target.checked)
          }
        />

        <span>
          Post Anonymously
        </span>
      </label>

      <p className={styles.info}>
        Your identity will be hidden from
        other users, but moderators can
        still identify the author if
        necessary.
      </p>
    </div>
  )
}

export default AnonToggle
