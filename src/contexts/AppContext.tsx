import { createContext, useContext, ReactNode } from 'react'
import { useUIStore } from "../stores/uiStore"
import type { Currency, Locale } from '@/types/index'

interface AppContextType {
  locale: Locale
  currency: Currency
  setLocale: (l: Locale) => void
  setCurrency: (c: Currency) => void
  formatPrice: (amount: number) => string
}

const AppContext = createContext<AppContextType | null>(null)

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  BRL: 'R$',
  USD: '$',
  EUR: '€',
}

const LOCALE_MAP: Record<Currency, string> = {
  BRL: 'pt-BR',
  USD: 'en-US',
  EUR: 'fr-FR',
}

export function AppProvider({ children }: { children: ReactNode }) {
  const locale      = useUIStore((s) => s.locale)
  const currency    = useUIStore((s) => s.currency)
  const setLocale   = useUIStore((s) => s.setLocale)
  const setCurrency = useUIStore((s) => s.setCurrency)

  const formatPrice = (amount: number): string => {
    return new Intl.NumberFormat(LOCALE_MAP[currency], {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
    }).format(amount)
  }

  return (
    <AppContext.Provider value={{ locale, currency, setLocale, setCurrency, formatPrice }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}