import type { UseStorageOptions } from '@vueuse/core'
import type { Ref } from 'vue'
import { useLocalStorage } from '@vueuse/core'
import { ref } from 'vue'

const SHOULD_PERSIST_STATE = !import.meta.env.DEV
  ? true
  : import.meta.env.VITE_DEV_PRESERVE_STATE === 'true'

export function shouldPersistState() {
  return SHOULD_PERSIST_STATE
}

export function usePersistentStorage<T>(key: string, initial: T, options?: UseStorageOptions<T>): Ref<T> {
  if (SHOULD_PERSIST_STATE) {
    return useLocalStorage<T>(key, initial, options)
  }

  return ref(initial) as Ref<T>
}
