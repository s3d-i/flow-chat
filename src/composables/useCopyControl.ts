import type { MaybeRefOrGetter } from 'vue'
import { computed, onBeforeUnmount, ref, toValue, watch } from 'vue'
import { copyToClipboard } from '~/utils/copy'

interface UseCopyControlOptions {
  source: MaybeRefOrGetter<string | undefined | null>
  getCopyValue?: () => string | undefined | null
  resetDelay?: number
}

export function useCopyControl(options: UseCopyControlOptions) {
  const { source, getCopyValue, resetDelay = 1600 } = options
  const copied = ref(false)

  let resetTimer: number | undefined

  const clearTimer = () => {
    if (typeof window === 'undefined' || resetTimer === undefined)
      return
    window.clearTimeout(resetTimer)
    resetTimer = undefined
  }

  const reset = () => {
    copied.value = false
    clearTimer()
  }

  const scheduleReset = () => {
    if (typeof window === 'undefined')
      return

    clearTimer()
    resetTimer = window.setTimeout(() => {
      copied.value = false
      resetTimer = undefined
    }, resetDelay)
  }

  const sourceValue = computed(() => {
    const raw = toValue(source)
    return typeof raw === 'string' ? raw : raw ?? ''
  })

  const resolveCopyValue = () => {
    if (getCopyValue) {
      const value = getCopyValue()
      return typeof value === 'string' ? value : value ?? ''
    }
    return sourceValue.value
  }

  async function copy() {
    const value = resolveCopyValue()
    if (!value)
      return false

    const success = await copyToClipboard(value)
    if (!success)
      return false

    copied.value = true
    scheduleReset()
    return true
  }

  watch(sourceValue, () => {
    if (copied.value)
      reset()
  })

  onBeforeUnmount(() => {
    clearTimer()
  })

  return {
    copied,
    copy,
    reset,
  }
}
