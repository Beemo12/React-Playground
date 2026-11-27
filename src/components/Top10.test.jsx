import { expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Top10 } from './Top10'

it('shows all ten films', () => {
  render(<Top10 />)
  expect(screen.getAllByRole('listitem')).toHaveLength(10)
  expect(screen.getByText('Fast Five')).toBeInTheDocument()
})
