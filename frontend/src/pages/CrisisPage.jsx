import Navbar from '../components/Navbar'

import styles from './CrisisPage.module.css'

function CrisisPage() {
  return (
    <>
      <Navbar />

      <div className={styles.container}>
        <div className={styles.card}>
          <h1>Crisis Resources</h1>

          <p className={styles.intro}>
            If you are experiencing emotional distress,
            thoughts of self-harm, or a mental health
            crisis, please seek immediate support.
          </p>

          <div className={styles.resource}>
            <h3>Tele-MANAS</h3>
            <p>
              National Mental Health Helpline
            </p>
            <strong>14416</strong>
          </div>

          <div className={styles.resource}>
            <h3>KIRAN Helpline</h3>
            <p>
              Mental Health Rehabilitation
              Helpline
            </p>
            <strong>1800-599-0019</strong>
          </div>

          <div className={styles.resource}>
            <h3>Emergency Services</h3>
            <p>
              If there is immediate danger,
              contact emergency services.
            </p>
            <strong>112</strong>
          </div>

          <div className={styles.resource}>
            <h3>Talk To Someone You Trust</h3>
            <p>
              Reach out to a family member,
              close friend, teacher, mentor,
              or healthcare professional.
            </p>
          </div>

          <div className={styles.note}>
            Seeking help is a sign of strength.
            You do not have to face difficult
            situations alone.
          </div>
        </div>
      </div>
    </>
  )
}

export default CrisisPage
