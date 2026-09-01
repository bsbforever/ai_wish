<template>
  <span :class="['inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-[\'Inter\'] font-semibold', cfg.badge, cfg.ring]">
    <span :class="['w-1.5 h-1.5 rounded-full', cfg.dot]" />
    {{ cfg.label }}
  </span>
</template>

<script>
import { STATUS_CONFIG } from '@/data/constants.js'

export default {
  name: 'StatusBadge',
  props: {
    status: { type: String, required: true },
  },
  computed: {
    cfg() {
      return STATUS_CONFIG[this.status]
    },
  },
}
</script>
