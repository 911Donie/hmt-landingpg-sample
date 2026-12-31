import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

/**
 * STUDENT ACCOUNTS (preview)
 *
 * This site has no server, so accounts are kept in the visitor's own browser.
 * They do not work on another device, the school cannot see them, and they must
 * not be used to protect private information. Before launch, replace the bodies
 * of register, login, logout and saveApplication below with calls to a real authentication
 * service. The pages and header only use what useAuth() returns.
 */

export type ApplicationDetails = { programme: string; qualification: string; phone: string; dob: string; city: string }
export type Application = ApplicationDetails & { reference: string; savedOn: string }
export type User = { name: string; email: string; application?: Application }
type Account = User & { salt: string; hash: string }
type Result = { ok: true } | { ok: false; error: string }
type Auth = {
  user: User | null
  register: (name: string, email: string, password: string) => Promise<Result>
  login: (email: string, password: string) => Promise<Result>
  logout: () => void
  saveApplication: (details: ApplicationDetails) => Result
}

const ACCOUNTS = 'ustudy.accounts'
const SESSION = 'ustudy.session'

const readAccounts = (): Account[] => {
  try {
    const list = JSON.parse(localStorage.getItem(ACCOUNTS) ?? '[]')
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

const readUser = (): User | null => {
  try {
    const email = localStorage.getItem(SESSION)
    const found = readAccounts().find((a) => a.email === email)
    return found ? { name: found.name, email: found.email, application: found.application } : null
  } catch {
    return null
  }
}

const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('')

/** Passwords are never stored as typed, only as a salted PBKDF2 hash. */
async function hashPassword(password: string, salt: string) {
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 600_000 }, key, 256)
  return hex(new Uint8Array(bits))
}

const normalise = (email: string) => email.trim().toLowerCase()
const unavailable: Result = { ok: false, error: 'Accounts are not available in this browser. Please check that site storage is allowed and try again.' }

const AuthContext = createContext<Auth | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readUser)

  const register: Auth['register'] = async (name, rawEmail, password) => {
    try {
      const email = normalise(rawEmail)
      const salt = hex(crypto.getRandomValues(new Uint8Array(16)))
      const hash = await hashPassword(password, salt)
      const accounts = readAccounts()
      if (accounts.some((a) => a.email === email)) return { ok: false, error: 'An account with this email already exists. Please log in instead.' }
      const next = { name: name.trim(), email }
      localStorage.setItem(ACCOUNTS, JSON.stringify([...accounts, { ...next, salt, hash }]))
      localStorage.setItem(SESSION, email)
      setUser(next)
      return { ok: true }
    } catch {
      return unavailable
    }
  }

  const login: Auth['login'] = async (rawEmail, password) => {
    try {
      const account = readAccounts().find((a) => a.email === normalise(rawEmail))
      if (!account || (await hashPassword(password, account.salt)) !== account.hash) {
        return { ok: false, error: 'The email or password is incorrect.' }
      }
      localStorage.setItem(SESSION, account.email)
      setUser({ name: account.name, email: account.email, application: account.application })
      return { ok: true }
    } catch {
      return unavailable
    }
  }

  const logout = () => {
    try {
      localStorage.removeItem(SESSION)
    } catch {
      /* storage blocked: nothing was saved */
    }
    setUser(null)
  }

  const saveApplication: Auth['saveApplication'] = (details) => {
    if (!user) return { ok: false, error: 'Please log in again.' }
    try {
      const accounts = readAccounts()
      const account = accounts.find((a) => a.email === user.email)
      if (!account) return { ok: false, error: 'Please log in again.' }
      account.application = {
        ...details,
        reference: account.application?.reference ?? `US-${hex(crypto.getRandomValues(new Uint8Array(4))).toUpperCase()}`,
        savedOn: account.application?.savedOn ?? new Date().toISOString(),
      }
      localStorage.setItem(ACCOUNTS, JSON.stringify(accounts))
      setUser({ ...user, application: account.application })
      return { ok: true }
    } catch {
      return unavailable
    }
  }

  return <AuthContext.Provider value={{ user, register, login, logout, saveApplication }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth must be used inside AuthProvider')
  return auth
}
