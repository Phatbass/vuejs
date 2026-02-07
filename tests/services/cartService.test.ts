import { describe, it, expect } from 'vitest'
import { getSum, getDiscountSum } from "../../src/services/cartService";

describe('cartService', () => {
  it.each([
    [10, 2, 20],
    [5.5, 3, 16.5],
    [1, 100, 100],
    [0, 5, 0],
    [10, 0, 0],
    [-5, 2, 0],
    [10, -1, 0],
  ])('getSum is correct for price: %d, count: %d', (price, count, expected) => {
    expect(getSum(price, count)).toBe(expected)
  })

  it.each([
    [10, 2, 20],
    [5.5, 3, 16.5],
    [1, 100, 100],
    [0, 5, 0],
    [10, 0, 0],
    [-5, 2, 0],
    [10, -1, 0],
  ])('getDiscountSum is correct for price: %d, count: %d', (price, count, expected) => {
    expect(getDiscountSum(price, count, 0)).toBe(expected)
  })
})
