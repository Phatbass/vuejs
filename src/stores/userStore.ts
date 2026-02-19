import {defineStore} from 'pinia'
import type {UserInterfaces} from '@/interfaces/userInterfaces'
import type {UserStateInterfaces} from "@/interfaces/userStateInterfaces.ts";

const STORAGE_KEY = 'currentUser'

const defaultUsers: UserInterfaces[] = [
  { id: 1, username: 'admin', password: 'admin123', discount: 50 },
  { id: 2, username: 'user', password: 'user123', discount: 13 },
  { id: 3, username: 'test', password: 'test123', discount: 10 }
]

export const useUserStore = defineStore('user', {
  state: (): UserStateInterfaces => ({
    currentUser: null,
    users: defaultUsers
  }),
  getters: {
    isAuthenticated(state): boolean {
      return state.currentUser !== null
    },
    getUsername(state): string | null {
      return state.currentUser?.username ?? null
    },
    getDiscount(state): number {
      return state.currentUser?.discount ?? 0
    }
  },
  actions: {
    loadFromStorage(): boolean {
      try {
        const stored = sessionStorage.getItem(STORAGE_KEY)
        if (stored !== null) {
          this.currentUser = JSON.parse(stored)
          return true
        }
      } catch (error) {
        console.error('Failed to load user from sessionStorage:', error)
      }
      return false
    },
    saveToStorage(): void {
      try {
        if (this.currentUser) {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(this.currentUser))
        } else {
          sessionStorage.removeItem(STORAGE_KEY)
        }
      } catch (error) {
        console.error('Failed to save user to sessionStorage:', error)
      }
    },
    login(username: string, password: string): boolean | undefined {
      const user = this.users.find(
        (u) => u.username === username && u.password === password
      )
      if (user) {
        this.currentUser = user
        this.saveToStorage()
        return true
      }
      return false
    },
    logout(): void {
      this.currentUser = null
      sessionStorage.removeItem(STORAGE_KEY)
    }
  }
})
