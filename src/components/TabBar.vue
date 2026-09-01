<template>
  <div
    class="flex gap-1 p-1 rounded-2xl mb-8"
    style="background:rgba(22,119,255,0.07);border:1px solid rgba(22,119,255,0.12)"
  >
    <button
      v-for="t in tabs"
      :key="t.key"
      :class="[
        'flex-1 py-2.5 rounded-xl font-[\'Plus_Jakarta_Sans\'] text-sm font-semibold transition-all duration-250',
        active === t.key ? 'text-white shadow-[0_4px_16px_rgba(22,119,255,0.35)]' : 'text-slate-500 hover:text-[#1677FF]',
      ]"
      :style="active === t.key ? { background: 'linear-gradient(135deg,#1677FF 0%,#4AABFF 100%)' } : {}"
      @click="$emit('change', t.key)"
    >
      {{ t.label }}
    </button>
  </div>
</template>

<script>
export default {
  name: 'TabBar',
  props: {
    active: { type: String, required: true },
  },
  emits: ['change'],
  data() {
    return {
      tabs: [
        { key: 'hall', label: '🌳 许愿树大厅' },
        { key: 'mine', label: '✦ 我的愿望' },
      ],
    }
  },
}
</script>
