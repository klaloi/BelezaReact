import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(
  amount: number,
  currency: 'BRL' | 'USD' | 'EUR' = 'BRL',
  locale: string = 'pt-BR'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(date: Date | string, locale = 'pt-BR'): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit', month: '2-digit', year: 'numeric',
  }).format(d)
}

export function calcDiscount(originalPrice: number, currentPrice: number): number {
  if (!originalPrice || originalPrice <= currentPrice) return 0
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export function generateId(prefix?: string): string {
  const id = Math.random().toString(36).substring(2, 9) + Date.now().toString(36)
  return prefix ? `${prefix}_${id}` : id
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength).trim() + '...'
}

export function getInitials(name: string): string {
  return name.split(' ').map((p) => p[0]).join('').toUpperCase().substring(0, 2)
}

export function formatCPF(cpf: string): string {
  const c = cpf.replace(/\D/g, '')
  return c.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
}

export function formatPhone(phone: string): string {
  const c = phone.replace(/\D/g, '')
  if (c.length === 11) return c.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
  return c.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')
}

export function getTimeRemaining(expiresAt: Date) {
  const total = expiresAt.getTime() - Date.now()
  const expired = total <= 0
  const minutes = Math.max(0, Math.floor((total / 1000 / 60) % 60))
  const seconds = Math.max(0, Math.floor((total / 1000) % 60))
  return { total, minutes, seconds, expired }
}

export function debounce<T extends (...args: unknown[]) => unknown>(fn: T, delay: number) {
  let timer: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}