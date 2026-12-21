export type Locale = 'es' | 'en'

/** Texto que existe en ambos idiomas del sitio. */
export interface LocalizedText {
  es: string
  en: string
}

/** Nombres propios (tecnologías, servicios) van como string; el resto, traducido. */
export type MaybeLocalized = string | LocalizedText
