<template>
  <div>
    <!-- Header row -->
    <div class="flex items-start justify-between gap-3 mb-5">
      <div>
        <h2 class="font-['Plus_Jakarta_Sans'] text-xl font-extrabold text-slate-800">许愿树大厅</h2>
        <p class="font-['Inter'] text-[13px] text-slate-400 mt-0.5">来自全行同事的奇思妙想，点赞支持好创意 🌟</p>
      </div>
      <div class="glass-card rounded-xl px-4 py-2 text-center shrink-0 flex flex-col items-center gap-1">
        <div class="font-['Plus_Jakarta_Sans'] text-lg font-extrabold" style="color:#1677FF">{{ totalCount }}</div>
        <div class="font-['Inter'] text-[10px] text-slate-400">愿望总数</div>
      </div>
    </div>

    <!-- Toolbar -->
    <div class="flex items-center gap-2 mb-5 flex-wrap">
      <!-- Sort pills -->
      <div class="flex gap-1.5 p-1 rounded-xl flex-1" style="background:rgba(22,119,255,0.06);border:1px solid rgba(22,119,255,0.10)">
        <button
          v-for="b in sortButtons"
          :key="b.key"
          :class="[
            'flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-[\'Plus_Jakarta_Sans\'] font-semibold transition-all duration-200',
            sortMode === b.key
              ? 'text-white shadow-[0_2px_10px_rgba(22,119,255,0.3)]'
              : 'text-slate-400 hover:text-[#1677FF]',
          ]"
          :style="sortMode === b.key ? { background: 'linear-gradient(135deg,#1677FF,#4AABFF)' } : {}"
          @click="onSort(b.key)"
        >
          <span>{{ b.icon }}</span> {{ b.label }}
        </button>
      </div>

      <!-- Post wish CTA -->
      <button class="btn-primary flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-['Plus_Jakarta_Sans'] text-sm font-bold shrink-0" @click="$emit('post-wish')">
        <span>✨</span> 发布愿望
      </button>
    </div>

    <!-- 2-col grid -->
    <div class="grid grid-cols-2 gap-4">
      <div
        v-for="(w, i) in displayed"
        :key="w.id + '-' + seed"
        class="timeline-node"
        :style="{ animationDelay: i * 0.05 + 's' }"
      >
        <HallCard :wish="w" />
      </div>
    </div>
  </div>
</template>

<script>
import { HALL_POOL } from '@/data/constants.js'
import HallCard from './HallCard.vue'

export default {
  name: 'HallPage',
  components: { HallCard },
  emits: ['post-wish'],
  data() {
    return {
      sortMode: 'random',
      seed: 0,
      sortButtons: [
        { key: 'random', label: '随机', icon: '🎲' },
        { key: 'likes',  label: '最热', icon: '🔥' },
        { key: 'date',   label: '最新', icon: '🕐' },
      ],
    }
  },
  computed: {
    totalCount() {
      return HALL_POOL.length
    },
    displayed() {
      // eslint-disable-next-line no-unused-expressions
      this.seed
      const pool = [...HALL_POOL]
      if (this.sortMode === 'random') return pool.sort(() => Math.random() - 0.5).slice(0, 10)
      if (this.sortMode === 'likes') return pool.sort((a, b) => b.likes - a.likes).slice(0, 10)
      return pool.sort((a, b) => b.id - a.id).slice(0, 10)
    },
  },
  methods: {
    onSort(key) {
      this.sortMode = key
      if (key === 'random') this.seed += 1
    },
  },
}
</script>
