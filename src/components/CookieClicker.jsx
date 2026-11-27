import { useState } from 'react'
import { grandmaCost } from '../utils/cookies'
import styles from './CookieClicker.module.css'

export function CookieClicker() {
  const [cookies, setCookies] = useState(0)
  const [grandmas, setGrandmas] = useState(0)

  const perClick = 1 + grandmas
  const cost = grandmaCost(grandmas)

  function bakeCookie() {
    setCookies((c) => c + perClick)
  }

  function buyGrandma() {
    if (cookies < cost) return
    setCookies((c) => c - cost)
    setGrandmas((g) => g + 1)
  }

  return (
    <section className={styles.clicker} aria-labelledby="cookie-heading">
      <h2 id="cookie-heading">Cookie clicker</h2>
      <p className={styles.intro}>Click the cookie. Grandmas add an extra cookie to every click.</p>

      <p className={styles.count} aria-live="polite">
        <strong>{cookies}</strong> {cookies === 1 ? 'cookie' : 'cookies'}
      </p>

      <button className={styles.cookie} onClick={bakeCookie} aria-label={`Bake ${perClick} cookies`} />

      <div className={styles.shop}>
        <p>
          Grandmas: <strong>{grandmas}</strong>
          <span className={styles.perClick}>+{perClick} per click</span>
        </p>
        <button className={styles.buy} onClick={buyGrandma} disabled={cookies < cost}>
          Buy a grandma for {cost} cookies
        </button>
      </div>
    </section>
  )
}
