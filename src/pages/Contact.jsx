import styles from './Contact.module.css'

const faq = [
  {
    question: 'What is this site?',
    answer:
      'A small React site I built to practise the basics: components, props, state, routing and fetching data from an API.',
  },
  {
    question: 'Where does the Pokémon data come from?',
    answer: 'From PokéAPI, a free public API. Every time you load the Games page, it picks one of the 1,025 Pokémon at random.',
  },
  {
    question: 'How does the cookie clicker work?',
    answer:
      'Every click bakes one cookie. Each grandma you buy adds one extra cookie per click, and each grandma costs 15% more than the last one.',
  },
]

export function Contact() {
  return (
    <>
      <h1>Contact</h1>
      <p className={styles.lead}>
        The quickest way to reach me is through GitHub, where you can also find my other projects:{' '}
        <a href="https://github.com/Beemo12">github.com/Beemo12</a>
      </p>

      <h2 className={styles.faqTitle}>Questions about this site</h2>
      <div className={styles.faq}>
        {faq.map((item) => (
          <details key={item.question} className={styles.item}>
            <summary className={styles.question}>{item.question}</summary>
            <p className={styles.answer}>{item.answer}</p>
          </details>
        ))}
        <details className={styles.item}>
          <summary className={styles.question}>Can I see the code?</summary>
          <p className={styles.answer}>
            Yes, it's on GitHub:{' '}
            <a href="https://github.com/Beemo12/React-Playground">Beemo12/React-Playground</a>
          </p>
        </details>
      </div>
    </>
  )
}
