import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import Page, { appTitle } from '../app/page'

test(`Page renders with app title ${appTitle}`, async () => {
  render(<Page />)
  expect(screen.getAllByText(appTitle)).toBeDefined()
})
