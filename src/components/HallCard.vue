<template>
  <div class="glass-card glass-card-hover rounded-2xl p-5 flex flex-col gap-3">
    <!-- Top row -->
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-1.5">
        <span :class="['w-2 h-2 rounded-full shrink-0', dotColor]" />
        <span class="font-['Inter'] text-xs text-slate-400 font-medium">{{ wish.category }}</span>
      </div>
      <span class="font-['DM_Mono'] text-[10px] text-slate-300">{{ wish.date }}</span>
    </div>

    <!-- Title -->
    <h3 class="font-['Plus_Jakarta_Sans'] text-[15px] font-bold text-slate-800 leading-snug">
      {{ wish.title }}
    </h3>

    <!-- Content -->
    <p class="font-['Inter'] text-[13px] text-slate-500 leading-relaxed line-clamp-2 flex-1">
      {{ wish.content }}
    </p>

    <!-- Bottom row -->
    <div class="flex items-center justify-between pt-1 border-t border-slate-100">
      <div class="flex items-center gap-2">
        <span :class="['inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold font-[\'Inter\']', statusCfg.badge]">
          <span :class="['w-1 h-1 rounded-full', statusCfg.dot]" />
          {{ statusCfg.label }}
        </span>
        <span class="font-['Inter'] text-[11px] text-slate-400">{{ wish.author }}</span>
      </div>

      <!-- Like button -->
      <button
        :class="[
          'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold font-[\'Plus_Jakarta_Sans\'] transition-all duration-200 active:scale-90',
          liked
            ? 'bg-red-50 text-red-500 border border-red-200 shadow-[0_0_12px_rgba(239,68,68,0.2)]'
            : 'bg-slate-50 text-slate-400 border border-slate-200 hover:bg-red-50 hover:text-red-400 hover:border-red-200',
        ]"
        @click="handleLike"
      >
        <span class="text-base leading-none" :style="{ transition: 'transform 0.2s', transform: liked ? 'scale(1.25)' : 'scale(1)' }">
          {{ liked ? '❤️' : '🤍' }}
        </span>
        {{ count }}
      </button>
    </div>
  </div>
</template>

<script>
import { CATEGORY_DOT, STATUS_CONFIG } from '@/data/constants.js'

export default {
  name: 'HallCard',
  props: {
    wish: { type: Object, required: true },
  },
  data() {
    return {
      liked: false,
      count: this.wish.likes,
    }
  },
  computed: {
    dotColor() {
      return CATEGORY_DOT[this.wish.category] || 'bg-slate-400'
    },
    statusCfg() {
      return STATUS_CONFIG[this.wish.status]
    },
  },
  methods: {
    handleLike() {
      if (this.liked) {
        this.liked = false
        this.count -= 1
      } else {
        this.liked = true
        this.count += 1
      }
    },
  },
}
</script>
