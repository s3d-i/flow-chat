<script setup lang="ts">
import { computed, ref } from 'vue'
import { toast } from 'vue-sonner'
import { useCopyControl } from '~/composables/useCopyControl'

const props = withDefaults(defineProps<{
  language?: string
  sourceKey?: string
  rawMarkdown?: string
}>(), {
  sourceKey: '',
  rawMarkdown: '',
})

const codeRef = ref<HTMLDivElement | null>(null)

const { copied, copy } = useCopyControl({
  source: () => props.rawMarkdown || props.sourceKey,
  getCopyValue: () => {
    const text = codeRef.value?.textContent ?? ''
    if (text.trim())
      return text
    return props.rawMarkdown || ''
  },
})

const buttonTitle = computed(() => copied.value ? 'Copied' : 'Copy')
const buttonIcon = computed(() => copied.value ? 'i-solar-check-bold' : 'i-solar-copy-bold')

async function handleCopy() {
  const success = await copy()
  if (success)
    toast.success('Code copied to clipboard')
  else
    toast.error('Failed to copy code')
}
</script>

<template>
  <div class="relative border border-gray-200 rounded-lg dark:border-gray-700">
    <div class="flex items-center justify-between px-3 py-2 text-xs text-gray-500 tracking-wide uppercase dark:text-gray-400">
      <span v-if="props.language">
        {{ props.language }}
      </span>
      <button
        class="copy-icon-btn"
        type="button"
        :title="buttonTitle"
        @click="handleCopy"
      >
        <div class="text-sm" :class="[buttonIcon]" />
      </button>
    </div>
    <div ref="codeRef" class="overflow-auto px-3 pb-3">
      <slot />
    </div>
  </div>
</template>
