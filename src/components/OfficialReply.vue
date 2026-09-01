<template>
  <div :class="['glass-reply rounded-2xl p-4 mt-3 ml-4 border', accentBorder]">
    <div class="flex items-start gap-3">
      <div class="w-8 h-8 rounded-full overflow-hidden ring-2 ring-blue-200 shadow-sm shrink-0" style="background:#e8f0ff">
        <img :src="heroMascot" alt="官方" class="w-full h-full object-cover scale-110" style="object-position:center 15%" />
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 mb-1.5">
          <span class="font-['Inter'] text-xs font-bold text-[#1677FF]">{{ reply.author }}</span>
          <span class="text-[10px] font-['DM_Mono'] text-slate-400">{{ reply.date }}</span>
        </div>
        <p class="text-slate-600 text-sm leading-relaxed">{{ reply.text }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import heroMascot from '@/imports/hero.png'

export default {
  name: 'OfficialReply',
  props: {
    reply: { type: Object, required: true },
    status: { type: String, required: true },
  },
  data() {
    return { heroMascot }
  },
  computed: {
    accentBorder() {
      return this.status === 'evaluating' ? 'border-sky-200' : 'border-emerald-200'
    },
  },
}
</script>
