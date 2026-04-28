import cardStyles from './Card.module.scss'
import styles from './AboutCard.module.scss'

function AboutCard({ text }: { text: string }) {
  return (
    <div className={cardStyles.card}>
      <h3 className={cardStyles.heading}>About</h3>
      <p className={styles.aboutText}>{text}</p>
    </div>
  )
}

export default AboutCard
