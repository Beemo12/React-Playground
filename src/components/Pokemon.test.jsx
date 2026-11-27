import { afterEach, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Pokemon } from './Pokemon'

const pikachu = {
  id: 25,
  name: 'pikachu',
  sprites: { front_default: 'pikachu.png', other: {} },
  types: [{ type: { name: 'electric' } }],
}

afterEach(() => vi.unstubAllGlobals())

it('shows the Pokémon once it has loaded', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(pikachu) }))
  render(<Pokemon />)
  expect(screen.getByText(/loading/i)).toBeInTheDocument()
  expect(await screen.findByText('pikachu')).toBeInTheDocument()
  expect(screen.getByText('#0025')).toBeInTheDocument()
  expect(screen.getByText('electric')).toBeInTheDocument()
})

it('explains what to do when PokéAPI cannot be reached', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))
  render(<Pokemon />)
  expect(await screen.findByText(/couldn't reach pokéapi/i)).toBeInTheDocument()
})
