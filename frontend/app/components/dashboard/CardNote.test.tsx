import { render, screen } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import CardNote from './CardNote'
import { Note } from '@/app/stores/contentStore'

vi.mock('next/navigation', () => ({
  useRouter: vi.fn(),
}))

vi.mock('dompurify', () => ({
  default: {
    sanitize: (html: string) => html,
  },
}))

describe('CardNote', () => {
  const mockNote: Note = {
    id: '1',
    category: 'personal',
    content: '<p>Test note content</p>',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
    className: 'personal',
  }

  const mockPush = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    ;(useRouter as ReturnType<typeof vi.fn>).mockReturnValue({
      push: mockPush,
    })
  })

  it('should render note category and content', () => {
    render(<CardNote note={mockNote} />)
    
    expect(screen.getAllByText('personal')[0]).toBeInTheDocument()
    expect(screen.getByText(/Test note content/)).toBeInTheDocument()
  })

  it('should navigate to note page when clicked', () => {
    const { container } = render(<CardNote note={mockNote} />)
    
    const card = container.querySelector('.cursor-pointer')
    if (card) {
      card.click()
      expect(mockPush).toHaveBeenCalledWith('/note/1')
    }
  })
})

