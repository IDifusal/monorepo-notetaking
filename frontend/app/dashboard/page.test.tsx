import { render, screen } from '@testing-library/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import DashboardPage from './page'
import useContentStore from '@/app/stores/contentStore'

vi.mock('next/navigation', () => ({
  useRouter: vi.fn(),
  useSearchParams: vi.fn(),
}))

vi.mock('@/app/stores/contentStore', () => ({
  __esModule: true,
  default: vi.fn(),
}))

vi.mock('@/app/components/common/DataLoader', () => ({
  DataLoader: () => null,
}))

vi.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt }: { src: string; alt: string }) => (
    <img src={src} alt={alt} />
  ),
}))

describe('DashboardPage', () => {
  const mockPush = vi.fn()
  const mockNotes = [
    {
      id: '1',
      category: 'personal',
      content: 'First note',
      created_at: '2024-01-15T10:00:00Z',
      updated_at: '2024-01-15T10:00:00Z',
      className: 'personal',
    },
    {
      id: '2',
      category: 'school',
      content: 'Second note',
      created_at: '2024-01-16T10:00:00Z',
      updated_at: '2024-01-16T10:00:00Z',
      className: 'school',
    },
  ]

  beforeEach(() => {
    vi.clearAllMocks()
    ;(useRouter as ReturnType<typeof vi.fn>).mockReturnValue({
      push: mockPush,
    })
    ;(useSearchParams as ReturnType<typeof vi.fn>).mockReturnValue({
      get: vi.fn().mockReturnValue(null),
    })
  })

  it('should render Add Note button', () => {
    ;(useContentStore as ReturnType<typeof vi.fn>).mockReturnValue({
      notes: [],
      categories: [],
      isLoading: false,
    })

    render(<DashboardPage />)
    
    expect(screen.getByText('Add Note')).toBeInTheDocument()
  })

  it('should render notes when available', () => {
    ;(useContentStore as ReturnType<typeof vi.fn>).mockReturnValue({
      notes: mockNotes,
      categories: [],
      isLoading: false,
    })

    render(<DashboardPage />)
    
    expect(screen.getByText(/First note/)).toBeInTheDocument()
    expect(screen.getByText(/Second note/)).toBeInTheDocument()
  })

  it('should show loading state', () => {
    ;(useContentStore as ReturnType<typeof vi.fn>).mockReturnValue({
      notes: [],
      categories: [],
      isLoading: true,
    })

    render(<DashboardPage />)
    
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })
})

