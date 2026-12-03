import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const USERS_KEY = 'marieUsers'
const TOKEN_KEY = 'authToken'
const USER_KEY = 'authUser'
const EXPIRY_KEY = 'authExpiresAt'

// Mock token expiration: 1 hour
const SESSION_DURATION = 60 * 60 * 1000

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem(USER_KEY)
      const expiresAt = Number(localStorage.getItem(EXPIRY_KEY))

      if (
        savedUser &&
        localStorage.getItem(TOKEN_KEY) &&
        expiresAt > Date.now()
      ) {
        return JSON.parse(savedUser)
      }

      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
      localStorage.removeItem(EXPIRY_KEY)
      return null
    } catch {
      return null
    }
  })

  const isAuthenticated = Boolean(user)

  function register(username, email, password) {
    const trimmedUsername = username.trim()
    const normalizedEmail = email.trim().toLowerCase()

    if (!trimmedUsername || !normalizedEmail || !password) {
      return { success: false, message: 'Please complete all fields.' }
    }

    if (password.length < 8) {
      return {
        success: false,
        message: 'Password must be at least 8 characters.',
      }
    }

    const users = (() => {
      try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || []
      } catch {
        return []
      }
    })()

    const emailExists = users.some(
      (existingUser) => existingUser.email === normalizedEmail,
    )

    if (emailExists) {
      return {
        success: false,
        message: 'An account with this email already exists.',
      }
    }

    const newUser = {
      id: Date.now().toString(),
      username: trimmedUsername,
      email: normalizedEmail,
      password,
      role: 'regular',
    }

    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]))

    return {
      success: true,
      message: 'Your account was created successfully!',
    }
  }

  function login(email, password) {
    const normalizedEmail = email.trim().toLowerCase()

    let users

    try {
      users = JSON.parse(localStorage.getItem(USERS_KEY)) || []
    } catch {
      return {
        success: false,
        message: 'Unable to retrieve account information.',
      }
    }

    const matchingUser = users.find(
      (existingUser) =>
        existingUser.email === normalizedEmail &&
        existingUser.password === password,
    )

    if (!matchingUser) {
      return {
        success: false,
        message: 'Invalid email or password.',
      }
    }

    // Simulated JWT for this course project
    const token = `mock_jwt_token_${Date.now()}`

    const authenticatedUser = {
      id: matchingUser.id,
      username: matchingUser.username,
      email: matchingUser.email,
      role: matchingUser.role,
    }

    const expiresAt = Date.now() + SESSION_DURATION

    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(authenticatedUser))
    localStorage.setItem(EXPIRY_KEY, expiresAt.toString())

    setUser(authenticatedUser)

    return { success: true, message: 'Login successful!' }
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    localStorage.removeItem(EXPIRY_KEY)
    setUser(null)
  }

  function hasRole(role) {
    return user?.role === role
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        register,
        login,
        logout,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// This hook is intentionally exported alongside the provider.
 // eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}

