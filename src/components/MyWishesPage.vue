<template>
  <div>
    <!-- Page header -->
    <div class="mb-8 flex items-start justify-between gap-6">
      <div>
        <span class="font-['DM_Mono'] text-[10px] tracking-[0.28em] text-[#1677FF]/70 uppercase mb-2 block">
          企业智能 AI 助手
        </span>
        <h1 class="font-['Plus_Jakarta_Sans'] text-4xl font-extrabold text-slate-900 leading-tight tracking-tight flex items-center gap-2">
          我的愿望
          <span class="christmas-tree text-2xl select-none">🎄</span>
        </h1>
        <p class="font-['Plus_Jakarta_Sans'] text-sm font-medium text-[#1677FF]/80 tracking-wide mt-1.5">
          AI 许愿树 · My Wishes Timeline
        </p>
        <p class="font-['Inter'] text-slate-500 text-[13px] mt-3 max-w-xs leading-relaxed">
          追踪您每一个功能愿望的完整生命周期，每一个声音都被倾听。
        </p>
      </div>
      <div class="glass-card rounded-2xl p-4 shrink-0 text-right min-w-[110px]">
        <div class="font-['Plus_Jakarta_Sans'] text-2xl font-extrabold" style="color:#1677FF">3</div>
        <div class="font-['Inter'] text-[10px] text-slate-400 mt-1 tracking-wide">愿望追踪中</div>
        <div class="mt-3 flex flex-col gap-1">
          <div v-for="item in statItems" :key="item.label" class="flex items-center justify-end gap-1.5">
            <span :class="['w-1.5 h-1.5 rounded-full', item.dot]" />
            <span class="font-['Inter'] text-[9px] text-slate-400">{{ item.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Submit form -->
    <div class="mb-10"><SubmitWishPanel /></div>

    <!-- Divider -->
    <div class="flex items-center gap-3 mb-8">
      <div class="h-px flex-1 bg-gradient-to-r from-transparent via-[#1677FF]/30 to-transparent" />
      <span class="label-shimmer font-['Plus_Jakarta_Sans'] text-sm font-bold tracking-widest px-1">✦ 愿望编年史 ✦</span>
      <div class="h-px flex-1 bg-gradient-to-r from-transparent via-[#1677FF]/30 to-transparent" />
    </div>

    <!-- Timeline -->
    <div class="relative">
      <div
        class="absolute left-[7px] top-5 bottom-0 w-0.5 rounded-full"
        style="background:linear-gradient(to bottom,#1677FF 0%,#4AABFF 50%,#00C896 100%);opacity:0.4;box-shadow:0 0 6px rgba(22,119,255,0.25)"
      />
      <div>
        <WishCard v-for="(w, i) in myWishes" :key="w.id" :wish="w" :index="i" />
      </div>
      <div class="flex gap-5 items-center">
        <div class="w-4 flex justify-center">
          <div class="w-2 h-2 rounded-full bg-blue-200 border border-blue-300" />
        </div>
        <p class="font-['Inter'] text-[11px] text-slate-300 tracking-wide">愿望编年史的起点</p>
      </div>
    </div>

    <!-- Footer -->
    <div class="mt-16 flex items-center justify-center gap-2 opacity-40">
      <img :src="heroMascot" alt="" class="w-5 h-5 rounded-full object-cover" style="object-position:center 15%" />
      <span class="font-['Inter'] text-[10px] text-slate-400 tracking-widest">
        智能指挥中心 · 每一个愿望都值得被认真对待
      </span>
    </div>
  </div>
</template>

<script>
import heroMascot from '@/imports/hero.png'
import { MY_WISHES } from '@/data/constants.js'
import SubmitWishPanel from './SubmitWishPanel.vue'
import WishCard from './WishCard.vue'

export default {
  name: 'MyWishesPage',
  components: { SubmitWishPanel, WishCard },
  data() {
    return {
      heroMascot,
      myWishes: MY_WISHES,
      statItems: [
        { dot: 'bg-amber-400', label: '1 待审核' },
        { dot: 'bg-sky-400',   label: '1 评估中' },
        { dot: 'bg-emerald-400', label: '1 已实现' },
      ],
    }
  },
}
</script>
