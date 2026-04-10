import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const isElectron = typeof window !== 'undefined' && window.process && (window.process as any).type === 'renderer'
// Alternative check if the first fails in some environments
export const isDesktop = typeof window !== 'undefined' && navigator.userAgent.toLowerCase().includes('electron')

