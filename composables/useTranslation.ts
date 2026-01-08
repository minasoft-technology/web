import { ref, computed } from 'vue'
import en from '~/lang/en.json'
import tr from '~/lang/tr.json'

type Messages = typeof en
type LocaleKey = 'en' | 'tr'

const messages: Record<LocaleKey, Messages> = { en, tr }

const currentLocale = ref<LocaleKey>('en')

function getNestedValue(obj: any, path: string): string {
  return path.split('.').reduce((acc, part) => acc?.[part], obj) || path
}

export function useTranslation() {
  const locale = computed(() => currentLocale.value)

  const t = (key: string): string => {
    return getNestedValue(messages[currentLocale.value], key)
  }

  const setLocale = (newLocale: LocaleKey) => {
    currentLocale.value = newLocale
  }

  return {
    t,
    locale,
    setLocale,
  }
}
