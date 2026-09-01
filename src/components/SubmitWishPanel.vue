<template>
  <div id="submit-form" class="glass-form rounded-2xl p-6">
    <div class="flex items-center gap-2 mb-5">
      <span style="color:#1677FF" class="text-sm">✦</span>
      <span class="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#1677FF] tracking-wide">提交愿望</span>
    </div>

    <!-- Employee ID -->
    <div class="mb-5">
      <span class="font-['Plus_Jakarta_Sans'] text-xs font-semibold text-slate-600 mb-2 block">员工工号</span>
      <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 select-none">
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" class="text-slate-400 shrink-0">
          <circle cx="8" cy="5" r="3" stroke="currentColor" stroke-width="1.4" />
          <path d="M2 14c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
        </svg>
        <span class="font-['DM_Mono'] text-xs text-slate-500 tracking-wide">ID: E1024</span>
        <svg width="10" height="10" viewBox="0 0 16 16" fill="none" class="text-slate-300 ml-0.5">
          <rect x="5" y="7" width="6" height="7" rx="1" stroke="currentColor" stroke-width="1.4" />
          <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
        </svg>
      </div>
    </div>

    <div class="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent mb-5" />

    <!-- Category -->
    <div class="mb-5">
      <span class="font-['Plus_Jakarta_Sans'] text-xs font-semibold text-slate-600 mb-3 block">选择分类</span>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="cat in categories"
          :key="cat"
          :class="[
            'px-3 py-1.5 rounded-full text-xs font-[\'Inter\'] font-semibold border transition-all duration-200',
            selectedCategory === cat
              ? 'text-white border-transparent shadow-[0_4px_14px_rgba(22,119,255,0.35)]'
              : categoryColors[cat] + ' border',
          ]"
          :style="selectedCategory === cat ? { background: 'linear-gradient(135deg,#1677FF,#4AABFF)' } : {}"
          @click="selectedCategory = cat"
        >{{ cat }}</button>
      </div>
    </div>

    <div class="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent mb-5" />

    <!-- Wish Title -->
    <div class="mb-4">
      <span class="font-['Plus_Jakarta_Sans'] text-xs font-semibold text-slate-600 mb-2 block">愿望标题</span>
      <input
        v-model="titleInput"
        type="text"
        placeholder="用一句话概括您的愿望…"
        maxlength="30"
        class="w-full bg-white/60 text-slate-700 text-sm font-['Plus_Jakarta_Sans'] font-medium placeholder-slate-300 outline-none rounded-xl border border-slate-200 focus:border-[#1677FF] px-3 py-2 transition-colors"
      />
      <div class="text-right mt-1">
        <span class="font-['DM_Mono'] text-[10px] text-slate-300">{{ titleInput.length }}/30</span>
      </div>
    </div>

    <!-- Description -->
    <div class="mb-4">
      <span class="font-['Plus_Jakarta_Sans'] text-xs font-semibold text-slate-600 mb-2 block">愿望描述</span>
      <textarea
        v-model="descInput"
        placeholder="描述您对智能体的愿望……是什么让您的工作流变得更神奇？"
        rows="3"
        maxlength="500"
        class="w-full bg-transparent text-slate-700 text-sm font-['Inter'] placeholder-slate-300 resize-none outline-none leading-relaxed"
      />
      <div class="h-px bg-gradient-to-r from-[#1677FF]/20 via-[#4AABFF]/20 to-transparent mt-2" />
    </div>

    <div class="flex items-center justify-between pt-1">
      <span class="font-['DM_Mono'] text-[11px] text-slate-300">{{ descInput.length }}/500</span>
      <button
        class="btn-primary px-6 py-2.5 rounded-full font-['Plus_Jakarta_Sans'] text-sm font-bold tracking-wide"
        :disabled="!canSubmit"
      >
        许下愿望 ✨
      </button>
    </div>
  </div>
</template>

<script>
import { CATEGORIES, CATEGORY_COLORS } from '@/data/constants.js'

export default {
  name: 'SubmitWishPanel',
  data() {
    return {
      titleInput: '',
      descInput: '',
      selectedCategory: '数据分析',
      categories: CATEGORIES,
      categoryColors: CATEGORY_COLORS,
    }
  },
  computed: {
    canSubmit() {
      return this.titleInput.trim().length > 0 && this.descInput.trim().length > 0 && !!this.selectedCategory
    },
  },
}
</script>
