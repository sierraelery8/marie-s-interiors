import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../contexts/AuthContext'
import { ProjectProvider } from '../contexts/ProjectContext'
import RoomDesigner from './RoomDesigner'

function renderRoomDesigner() {
  localStorage.clear()
  localStorage.setItem('authUser', JSON.stringify({
    id: 'test-user-1',
    username: 'Test User',
    email: 'test@example.com',
    role: 'regular',
  }))
  localStorage.setItem('authToken', 'mock_test_token')
  localStorage.setItem(
    'authExpiresAt',
    (Date.now() + 60 * 60 * 1000).toString()
  )

  return render(
    <MemoryRouter>
      <AuthProvider>
        <ProjectProvider>
          <RoomDesigner />
        </ProjectProvider>
      </AuthProvider>
    </MemoryRouter>
  )
}

describe('Room Designer Page', () => {
  it('displays the Room Designer page', () => {
    renderRoomDesigner()

    expect(
      screen.getByText(/room designer/i)
    ).toBeInTheDocument()
  })

  it('displays the available color palettes', () => {
    renderRoomDesigner()

    expect(
      screen.getByRole('button', { name: /warm ivory/i })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: /soft sage/i })
    ).toBeInTheDocument()
  })

  it('displays the available materials', () => {
    renderRoomDesigner()

    expect(
      screen.getAllByText(/natural linen/i).length
    ).toBeGreaterThan(0)

    expect(
      screen.getAllByText(/light oak/i).length
    ).toBeGreaterThan(0)
  })
})
