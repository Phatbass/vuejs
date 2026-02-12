import { describe, it, expect } from 'vitest'
import {getProductImageUrl} from "../../src/services/productService";

describe('productService', () => {
    it.each([
        ['', '/images/96x96.png'],
        ['test.png', 'test.png'],
        ['   test.png    ', 'test.png'],
    ])('getProductImageUrl', (image, expected) => {
        expect(getProductImageUrl(image)).toBe(expected)
    })
})
