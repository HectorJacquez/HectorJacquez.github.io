import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Listening } from './Listening'

describe('Listening page', () => {
  it('renders every chart section and its data', () => {
    render(<Listening />)
    for (const title of ['Plays by month', 'Spotify vs. my server in 2026', 'Top 10 artists', 'Plays by time of day', 'My library by mood']) {
      expect(screen.getByRole('heading', { name: title })).toBeTruthy()
    }
    // a data-driven value that only appears if a chart/table actually rendered
    expect(screen.getAllByText(/Aphex Twin/).length).toBeGreaterThan(0)
    expect(document.querySelectorAll('svg').length).toBeGreaterThanOrEqual(4)
  })

  it('shows the Wrapped story video with its own controls, never autoplaying sound', () => {
    render(<Listening />)
    expect(screen.getByRole('heading', { name: 'My 2026 Wrapped' })).toBeTruthy()
    const video = screen.getByTestId('wrapped-video') as HTMLVideoElement
    expect(video.querySelector('source')?.getAttribute('src')).toMatch(/media\/wrapped-2026-story\.mp4$/)
    expect(video.getAttribute('poster')).toMatch(/media\/wrapped-2026-poster\.jpg$/)
    expect(video.hasAttribute('controls')).toBe(true)
    expect(video.hasAttribute('autoplay')).toBe(false)
  })
})
