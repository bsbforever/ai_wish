<template>
  <div class="timeline-node flex gap-5" :style="{ animationDelay: index * 0.15 + 's' }">
    <div class="flex flex-col items-center shrink-0">
      <div :class="['w-4 h-4 rounded-full border-2 border-white z-10 mt-6', cfg.nodeBg, cfg.nodeRing]" />
    </div>
    <div class="flex-1 pb-10">
      <div class="glass-card glass-card-hover rounded-2xl p-5 cursor-pointer">
        <div class="flex items-start justify-between gap-3 mb-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-['DM_Mono'] text-[11px] text-slate-400">{{ wish.date }}</span>
            <span class="w-1 h-1 rounded-full bg-slate-300" />
            <span class="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-[#1677FF] font-['Inter'] font-medium">
              {{ wish.category }}
            </span>
          </div>
          <button
            class="text-slate-300 hover:text-slate-500 transition-colors text-base leading-none shrink-0 mt-0.5"
            @click="expanded = !expanded"
          >
            {{ expanded ? '⌃' : '⌄' }}
          </button>
        </div>
        <h3 class="font-['Plus_Jakarta_Sans'] text-base font-bold text-slate-800 mb-1.5">{{ wish.title }}</h3>
        <p class="text-slate-500 font-['Inter'] text-[13px] leading-relaxed mb-4">{{ wish.content }}</p>
        <div class="flex items-center justify-between">
          <StatusBadge :status="wish.status" />
          <span v-if="wish.reply" class="text-[10px] font-['Inter'] text-slate-400 flex items-center gap-1">
            <span style="color:#1677FF">◈</span> 官方已回复
          </span>
        </div>
      </div>
      <OfficialReply v-if="wish.reply && expanded" :reply="wish.reply" :status="wish.status" />
    </div>
  </div>
</template>

<script>
import StatusBadge from './StatusBadge.vue'
import OfficialReply from './OfficialReply.vue'
import { STATUS_CONFIG } from '@/data/constants.js'

export default {
  name: 'WishCard',
  components: { StatusBadge, OfficialReply },
  props: {
    wish: { type: Object, required: true },
    index: { type: Number, required: true },
  },
  data() {
    return { expanded: true }
  },
  computed: {
    cfg() {
      return STATUS_CONFIG[this.wish.status]
    },
  },
}
</script>
