import { describe, expect, it } from 'vitest'
import { useUserStore } from '../../src/stores/userStore'

describe('userStore', () => {
  it('isAuthenticated', () => {
    const userStore = useUserStore()
    expect(userStore.isAuthenticated).toBe(false)

    userStore.login('admin', 'admin123')

    const expectToBe = true
    const actual = userStore.isAuthenticated
    expect(actual).toBe(expectToBe)
  })

  it('currentUser and getUsername after login', () => {
    const userStore = useUserStore()
    userStore.login('admin', 'admin123')

    const expectToStrictEqual = { id: 1, username: 'admin', password: 'admin123', discount: 50 }
    expect(userStore.currentUser).toStrictEqual(expectToStrictEqual)
    expect(userStore.getUsername).toBe('admin')
  })

  it('getDiscount', () => {
    const userStore = useUserStore()
    userStore.login('user', 'user123')

    const expectToBe = 13
    const actual = userStore.getDiscount
    expect(actual).toBe(expectToBe)
  })

  it('loadFromStorage', () => {
    const storedUser = { id: 1, username: 'admin', password: 'admin123', discount: 50 }
    sessionStorage.setItem('currentUser', JSON.stringify(storedUser))

    const userStore = useUserStore()
    const result = userStore.loadFromStorage()

    expect(result).toBe(true)
    expect(userStore.currentUser).toEqual(storedUser)
  })

  it('login with valid credentials', () => {
    const userStore = useUserStore()
    const result = userStore.login('admin', 'admin123')

    expect(result).toBe(true)
    expect(userStore.currentUser).not.toBeNull()
    expect(userStore.getUsername).toBe('admin')
  })

  it('login with invalid credentials', () => {
    const userStore = useUserStore()
    const result = userStore.login('admin', 'wrongpassword')

    expect(result).toBe(false)
    expect(userStore.currentUser).toBeNull()
  })

  it('logout', () => {
    const userStore = useUserStore()
    userStore.login('admin', 'admin123')
    userStore.logout()

    const expectToBe = false
    const actual = userStore.isAuthenticated
    expect(actual).toBe(expectToBe)
    expect(userStore.currentUser).toBeNull()
  })

  it('mistake password for login', () => {
    const userStore = useUserStore()
    const result = userStore.login('unknown', 'user123')

    expect(result).toBe(false)
    expect(userStore.currentUser).toBeNull()
  })
})
