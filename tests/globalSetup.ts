import {beforeEach} from "vitest";
import {createPinia, setActivePinia} from "pinia";

/**
 * Create a new Pinia instance for each test.
 */
beforeEach(() => {
  setActivePinia(createPinia())
})

/**
 * Mock sessionStorage for Vitest (Node.js has no browser APIs).
 */
const sessionStorageMock = (() => {
  let store: Record<string, string> = {}

  return {
    getItem(key: string): string | null {
      return store[key] ?? null
    },
    setItem(key: string, value: string): void {
      store[key] = value
    },
    removeItem(key: string): void {
      delete store[key]
    },
    clear(): void {
      store = {}
    },
    get length(): number {
      return Object.keys(store).length
    },
    key(index: number): string | null {
      const keys = Object.keys(store)
      return keys[index] ?? null
    },
  }
})()

Object.defineProperty(globalThis, 'sessionStorage', {
  value: sessionStorageMock,
  writable: true,
})
