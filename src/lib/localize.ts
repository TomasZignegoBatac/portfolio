import type { Locale, MaybeLocalized } from '@/types/content'

export function localize(text: MaybeLocalized, locale: Locale): string {
  return typeof text === 'string' ? text : text[locale]
}
