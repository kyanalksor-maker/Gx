import create from 'zustand'

export type ThemeMode = 'light' | 'dark'
export type LocaleOption = 'ar' | 'en'

type UIState = {
  theme: ThemeMode
  locale: LocaleOption
  setTheme: (theme: ThemeMode) => void
  setLocale: (locale: LocaleOption) => void
}

export const useUIStore = create<UIState>((set) => ({
  theme: 'light',
  locale: 'ar',
  setTheme: (theme) => set({ theme }),
  setLocale: (locale) => set({ locale }),
}))
