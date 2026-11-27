import { movies } from '../data/movies'
import styles from './Top10.module.css'

function Top10Item({ number, title, year, director }) {
  return (
    <li className={styles.item}>
      <span className={styles.number} aria-hidden="true">
        {number}
      </span>
      <div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.meta}>
          {year}, directed by {director}
        </p>
      </div>
    </li>
  )
}

export function Top10() {
  return (
    <section aria-labelledby="top10-heading">
      <h2 id="top10-heading">My top 10: the Fast & Furious saga</h2>
      <p className={styles.intro}>All ten main films, in release order.</p>
      <ol className={styles.list}>
        {movies.map((movie, index) => (
          <Top10Item key={movie.title} number={index + 1} {...movie} />
        ))}
      </ol>
    </section>
  )
}
