import { NavLink, Route, Routes } from 'react-router'
import { Home } from './pages/Home'
import { Games } from './pages/Games'
import { Contact } from './pages/Contact'
import styles from './App.module.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/games', label: 'Games' },
  { to: '/contact', label: 'Contact' },
]

function App() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.wordmark}>
          Beemo
        </NavLink>
        <nav aria-label="Main">
          <ul className={styles.nav}>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end
                  className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className={styles.main}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/games" element={<Games />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
