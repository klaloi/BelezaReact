import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import type { Theme } from '@/types/index'

interface UIState {
  theme: Theme
  locale: 'pt-BR' | 'en-US' | 'fr-FR'
  currency: 'BRL' | 'USD' | 'EUR'
  isSearchOpen: boolean
  isMobileMenuOpen: boolean
  modal: { isOpen: boolean; type: string | null; data?: unknown }
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  setLocale: (locale: 'pt-BR' | 'en-US' | 'fr-FR') => void
  setCurrency: (currency: 'BRL' | 'USD' | 'EUR') => void
  toggleSearch: () => void
  toggleMobileMenu: () => void
  openModal: (type: string, data?: unknown) => void
  closeModal: () => void
}

export const useUIStore = create<UIState>()(
  persist(
    immer((set) => ({
      theme: 'light',
      locale: 'pt-BR',
      currency: 'BRL',
      isSearchOpen: false,
      isMobileMenuOpen: false,
      modal: { isOpen: false, type: null },

      setTheme:   (theme)    => set((state) => { state.theme = theme }),
      toggleTheme: ()        => set((state) => { state.theme = state.theme === 'light' ? 'dark' : 'light' }),
      setLocale:  (locale)   => set((state) => { state.locale = locale }),
      setCurrency:(currency) => set((state) => { state.currency = currency }),
      toggleSearch: ()       => set((state) => { state.isSearchOpen = !state.isSearchOpen }),
      toggleMobileMenu: ()   => set((state) => { state.isMobileMenuOpen = !state.isMobileMenuOpen }),

      openModal: (type, data) => set((state) => {
        state.modal = { isOpen: true, type, data }
      }),
      closeModal: () => set((state) => {
        state.modal = { isOpen: false, type: null, data: undefined }
      }),
    })),
    {
      name: 'belezastore-ui',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        locale: state.locale,
        currency: state.currency,
      }),
    }
  )
)