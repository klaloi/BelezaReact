import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import type { CartItem } from '@/types/index'
import { generateId } from '@lib/utils'

interface CartState {
  items: CartItem[]
  isOpen: boolean
  addItem: (item: Omit<CartItem, 'id'>) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  getItemCount: () => number
  getSubtotal: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    immer((set, get) => ({
      items: [],
      isOpen: false,

      addItem: (newItem) => {
        set((state) => {
          const variantKey = JSON.stringify(newItem.selectedVariants || {})
          const existing = state.items.find(
            (item) =>
              item.productId === newItem.productId &&
              JSON.stringify(item.selectedVariants || {}) === variantKey
          )
          if (existing) {
            existing.quantity += newItem.quantity
          } else {
            state.items.push({ ...newItem, id: generateId('cart') })
          }
        })
      },

      removeItem: (id) => {
        set((state) => {
          state.items = state.items.filter((item) => item.id !== id)
        })
      },

      updateQuantity: (id, quantity) => {
        set((state) => {
          if (quantity <= 0) {
            state.items = state.items.filter((item) => item.id !== id)
            return
          }
          const item = state.items.find((item) => item.id === id)
          if (item) item.quantity = quantity
        })
      },

      clearCart: () => set((state) => { state.items = [] }),

      toggleCart: () => set((state) => { state.isOpen = !state.isOpen }),
      openCart:   () => set((state) => { state.isOpen = true }),
      closeCart:  () => set((state) => { state.isOpen = false }),

      getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      getSubtotal:  () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    })),
    {
      name: 'belezastore-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
)