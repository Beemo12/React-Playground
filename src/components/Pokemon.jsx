import { useCallback, useEffect, useState } from 'react'
import { randomPokemonId, typeColors } from '../utils/pokemon'
import styles from './Pokemon.module.css'

export function Pokemon() {
  const [pokemon, setPokemon] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [request, setRequest] = useState(0) // bump to load another Pokémon

  const showAnother = useCallback(() => setRequest((n) => n + 1), [])

  useEffect(() => {
    // Cancel the request if the component unmounts or a new one starts.
    const controller = new AbortController()
    setStatus('loading')

    fetch(`https://pokeapi.co/api/v2/pokemon/${randomPokemonId()}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`PokéAPI answered ${response.status}`)
        return response.json()
      })
      .then((data) => {
        setPokemon(data)
        setStatus('ready')
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('error')
      })

    return () => controller.abort()
  }, [request])

  const mainType = pokemon?.types[0].type.name
  const image =
    pokemon?.sprites.other?.['official-artwork']?.front_default ?? pokemon?.sprites.front_default

  return (
    <section className={styles.wrapper} aria-labelledby="pokemon-heading">
      <h2 id="pokemon-heading">Random Pokémon</h2>
      <p className={styles.intro}>A new one from PokéAPI every time.</p>

      <div
        className={styles.card}
        style={{ '--type-color': typeColors[mainType] ?? 'var(--line)' }}
        aria-live="polite"
        aria-busy={status === 'loading'}
      >
        {status === 'error' && (
          <p className={styles.message}>
            Couldn't reach PokéAPI. Check your internet connection and try again.
          </p>
        )}
        {status === 'loading' && !pokemon && <p className={styles.message}>Loading a Pokémon…</p>}
        {pokemon && status !== 'error' && (
          <>
            <div className={styles.cardTop}>
              <h3 className={styles.name}>{pokemon.name}</h3>
              <span className={styles.id}>#{String(pokemon.id).padStart(4, '0')}</span>
            </div>
            <div className={styles.art}>
              {image && <img src={image} alt={pokemon.name} width="200" height="200" />}
            </div>
            <ul className={styles.types} aria-label="Types">
              {pokemon.types.map(({ type }) => (
                <li key={type.name} className={styles.type} style={{ background: typeColors[type.name] }}>
                  {type.name}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <button className={styles.button} onClick={showAnother} disabled={status === 'loading'}>
        Show another Pokémon
      </button>
    </section>
  )
}
