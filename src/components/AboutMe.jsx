import styles from './AboutMe.module.css'

export function AboutMe() {
  return (
    <section className={styles.about}>
      <img
        className={styles.avatar}
        src="https://github.com/Beemo12.png?size=240"
        alt="Beemo's GitHub profile picture"
        width="120"
        height="120"
      />
      <div className={styles.text}>
        <h1>Hi, I'm Beemo</h1>
        <p>
          I'm a student developer who builds websites, desktop tools and apps. I made this site to
          practise React: components, props, state, routing and fetching data from an API.
        </p>
      </div>
    </section>
  )
}
