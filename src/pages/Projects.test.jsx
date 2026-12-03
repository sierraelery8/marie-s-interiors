import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../contexts/AuthContext'
import { ProjectProvider } from '../contexts/ProjectContext'
import Projects from './Projects'

function renderProjects() {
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
          <Projects />
        </ProjectProvider>
      </AuthProvider>
    </MemoryRouter>
  )
}

describe('Projects Page', () => {
  it('displays the Projects page heading', () => {
    renderProjects()

    expect(
      screen.getByRole('heading', { name: /projects/i })
    ).toBeInTheDocument()
  })

  it('displays existing projects', () => {
    renderProjects()

    expect(
      screen.getByText(/the living room refresh/i)
    ).toBeInTheDocument()

    expect(
      screen.getByText(/a peaceful bedroom/i)
    ).toBeInTheDocument()
  })

  it('displays the new project button', () => {
    renderProjects()

    expect(
      screen.getByRole('button', { name: /new project/i })
    ).toBeInTheDocument()
  })
})
