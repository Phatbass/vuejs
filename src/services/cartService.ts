import {useCartStore} from "@/stores/cartStore";

/**
 * Calculate the sum of the product price multiplied by the count, with discount applied.
 * @param price
 * @param count
 * @param discount
 */
export const getDiscountSum = (price: number, count: number, discount: number): number => {
  if (price <= 0 || count <= 0) {
    return 0
  }

  const discountMultiplier = 1 - discount / 100
  return price * count * discountMultiplier
}

/**
 * Calculate the sum of the product price multiplied by the count.
 * @param price
 * @param count
 */
export const getSum = (price: number, count: number): number => {
  if (price <= 0 || count <= 0) {
    return 0
  }

  return price * count
}

/**
 * Check if the product is already in the cart
 * @param productId
 */
export const checkAndReturnCountIfProductExistsInCart = (
    productId: number
): number => {
  const cartStore = useCartStore()
  cartStore.loadFromStorage();

  const cartItem = cartStore.cartProducts.find(item => item.id === productId)

  if (cartItem) {
    return cartItem.count
  }

  return 0
}

/**
 * Add product to cart. If product already exists in cart, update the count.
 *
 * @param productId
 * @param productPrice
 * @param count
 * @param discount
 */
export const addProductToCart = (
    productId: number,
    productPrice: number,
    count: number,
    discount: number
): void => {
  const sum = discount > 0
      ? getDiscountSum(productPrice, count, discount)
      : getSum(productPrice, count)

  useCartStore().addProductToCart({
    id: productId,
    price: productPrice,
    count: count,
    sum: sum
  })
}
