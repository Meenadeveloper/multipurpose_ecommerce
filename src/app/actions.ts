// Note: Server actions are not supported with static export
// This function is kept for reference but cannot be used with 'use server'

export function addToCart(formData: FormData) {
  // Handle form submission logic here
  const formObjectEntries = Object.fromEntries(formData.entries())
  console.log('Add to cart submitted:', formObjectEntries)
  // You can add your cart logic here, such as updating the cart state or making an API call
}
