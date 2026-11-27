import { Pokemon } from '../components/Pokemon'
import { CookieClicker } from '../components/CookieClicker'
import styles from './Games.module.css'

export function Games() {
  return (
    <>
      <h1 className={styles.title}>Games</h1>
      <div className={styles.grid}>
        <Pokemon />
        <CookieClicker />
      </div>
    </>
  )
}
