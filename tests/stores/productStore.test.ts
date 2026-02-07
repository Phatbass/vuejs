import { describe, expect, it } from 'vitest'
import { useProductStore } from '../../src/stores/productStore'

const sampleProduct = {
  id: 1,
  title: 'Test Product',
  price: 100,
  description: 'Description',
  category: 'Category',
  image: 'image.png',
}

describe('productStore', () => {
  it('productItems after setProducts', () => {
    const productStore = useProductStore()
    const products = [sampleProduct]
    productStore.setProducts(products)

    expect(productStore.productItems).toStrictEqual(products)
  })

  it('productItems', () => {
    const productStore = useProductStore()
    productStore.setProducts([sampleProduct])

    const expectToStrictEqual = [sampleProduct]
    expect(productStore.productItems).toStrictEqual(expectToStrictEqual)
  })

  it('addProduct', () => {
    const productStore = useProductStore()
    productStore.addProduct(sampleProduct)

    expect(productStore.productItems).toHaveLength(1)
    expect(productStore.productItems[0]).toStrictEqual(sampleProduct)
  })

  it('loadFromStorage', () => {
    const storedProducts = [sampleProduct]
    sessionStorage.setItem('productItems', JSON.stringify(storedProducts))

    const productStore = useProductStore()
    const result = productStore.loadFromStorage()

    expect(result).toBe(true)
    expect(productStore.productItems).toEqual(storedProducts)
  })

  it('setProducts replaces existing', () => {
    const productStore = useProductStore()
    productStore.setProducts([sampleProduct])

    const otherProduct = { ...sampleProduct, id: 2, title: 'Other' }
    productStore.setProducts([otherProduct])

    expect(productStore.productItems).toHaveLength(1)
    expect(productStore.productItems[0]).toStrictEqual(otherProduct)
  })

  it('addProduct appends to existing', () => {
    const productStore = useProductStore()
    productStore.setProducts([sampleProduct])

    const secondProduct = { ...sampleProduct, id: 2, title: 'Second' }
    productStore.addProduct(secondProduct)

    expect(productStore.productItems).toHaveLength(2)
    expect(productStore.productItems[0]).toStrictEqual(sampleProduct)
    expect(productStore.productItems[1]).toStrictEqual(secondProduct)
  })
})
