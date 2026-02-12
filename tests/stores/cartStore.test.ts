import {describe, expect, it} from 'vitest'
import {useCartStore} from "../../src/stores/cartStore";
import {defaultCartProductForTest} from "../data/product";

describe('cartStore', () => {
    it('getTotalCount', () => {
        const cartStore = useCartStore()
        cartStore.addProductToCart(defaultCartProductForTest)

        const expectToBe = 1
        const actual = cartStore.getTotalCount

        expect(actual).toBe(expectToBe)
    })

    it('cartProducts', () => {
        const cartStore = useCartStore()
        cartStore.addProductToCart(defaultCartProductForTest)

        const expectToStrictEqual = [{"id":1,"price":100,"count":1,"sum":100}]
        expect(cartStore.cartProducts).toStrictEqual(expectToStrictEqual)
    })

    it('getTotalSum', () => {
        const cartStore = useCartStore()
        cartStore.addProductToCart(defaultCartProductForTest)

        const expectToBe = 100
        const actual = cartStore.getTotalSum

        expect(actual).toBe(expectToBe)
    })

    it('clearCart', () => {
        const cartStore = useCartStore()
        cartStore.addProductToCart(defaultCartProductForTest)
        cartStore.clearCart()

        const expectToBe = 0
        const actual = cartStore.getTotalCount

        expect(actual).toBe(expectToBe)
    })

    it('removeProductFromCart', () => {
        const cartStore = useCartStore()
        cartStore.addProductToCart(defaultCartProductForTest)
        cartStore.removeProductFromCart(1)

        const expectToBe = 0
        const actual = cartStore.getTotalCount

        expect(actual).toBe(expectToBe)
    })

    it('mistake id for removeProductFromCart', () => {
        const cartStore = useCartStore()
        cartStore.addProductToCart(defaultCartProductForTest)
        cartStore.removeProductFromCart(2)

        const expectToBe = 1
        const actual = cartStore.getTotalCount

        expect(actual).toBe(expectToBe)
    })
})
