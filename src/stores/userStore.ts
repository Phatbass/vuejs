import { ref } from 'vue'
import type { UserInterfaces } from '@/interfaces/userInterfaces'

const STORAGE_KEY = 'currentUser'

const defaultUsers: UserInterfaces[] = [
  { id: 1, username: 'admin', password: 'admin123', discount: 50 },
  { id: 2, username: 'user', password: 'user123', discount: 13 },
  { id: 3, username: 'test', password: 'test123', discount: 10 }
]

const currentUser = ref<UserInterfaces | null>(null)
const users = ref<UserInterfaces[]>(defaultUsers)

// Load the current user from sessionStorage on initialization
const loadFromStorage = () => {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    if (stored) {
      currentUser.value = JSON.parse(stored)
      return true
    }
  } catch (error) {
    console.error('Failed to load user from sessionStorage:', error)
  }
  return false
}

// Save the current user to sessionStorage
const saveToStorage = () => {
  try {
    if (currentUser.value) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser.value))
    } else {
      sessionStorage.removeItem(STORAGE_KEY)
    }
  } catch (error) {
    console.error('Failed to save user to sessionStorage:', error)
  }
}

// Login user
const login = (username: string, password: string): boolean => {
  const user = users.value.find(
      (u) => u.username === username && u.password === password
  )

  if (user) {
    currentUser.value = user
    saveToStorage()
    return true
  }

  return false
}

// Logout user
const logout = () => {
  currentUser.value = null
  sessionStorage.removeItem(STORAGE_KEY)
}

// Check if the user is authenticated
const isAuthenticated = () => {
  return currentUser.value !== null
}

// Get current username
const getUsername = () => {
  return currentUser.value?.username || null
}

const getDiscount = () => {
  return currentUser.value?.discount || 0
}

export const useUserStore = () => {
  loadFromStorage()

  return {
    currentUser,
    users,
    login,
    logout,
    isAuthenticated,
    getUsername,
    getDiscount,
    loadFromStorage
  }
}
