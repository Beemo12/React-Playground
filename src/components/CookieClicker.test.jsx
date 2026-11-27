import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { CookieClicker } from './CookieClicker'
import { grandmaCost } from '../utils/cookies'

function clickCookie(times) {
  const cookie = screen.getByRole('button', { name: /bake/i })
  for (let i = 0; i < times; i++) fireEvent.click(cookie)
}

describe('grandmaCost', () => {
  it('starts at 20 and always returns whole numbers', () => {
    expect(grandmaCost(0)).toBe(20)
    for (let n = 0; n < 30; n++) expect(Number.isInteger(grandmaCost(n))).toBe(true)
  })

  it('gets more expensive with every grandma', () => {
    expect(grandmaCost(1)).toBeGreaterThan(grandmaCost(0))
    expect(grandmaCost(10)).toBeGreaterThan(grandmaCost(9))
  })
})

describe('CookieClicker', () => {
  it('bakes one cookie per click', () => {
    render(<CookieClicker />)
    clickCookie(3)
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('only lets you buy a grandma when you can afford one', () => {
    render(<CookieClicker />)
    const buy = screen.getByRole('button', { name: /buy a grandma/i })
    expect(buy).toBeDisabled()
    clickCookie(20)
    expect(buy).toBeEnabled()
  })

  it('pays for the grandma, and each grandma adds a cookie per click', () => {
    render(<CookieClicker />)
    clickCookie(25)
    fireEvent.click(screen.getByRole('button', { name: /buy a grandma/i }))
    expect(screen.getByText('5')).toBeInTheDocument() // 25 - 20
    clickCookie(1)
    expect(screen.getByText('7')).toBeInTheDocument() // +2 per click now
  })
})
