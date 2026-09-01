<template>
  <header class="glass-nav sticky top-0 z-30 w-full">
    <div class="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
      <div class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-full overflow-hidden shrink-0 ring-2 ring-blue-200 shadow-md" style="background:#e8f0ff">
          <img :src="heroMascot" alt="CSRCB" class="w-full h-full object-cover scale-110" style="object-position:center 15%" />
        </div>
        <div class="flex flex-col leading-none">
          <span
            class="font-['Plus_Jakarta_Sans'] text-sm font-extrabold tracking-widest"
            style="background:linear-gradient(135deg,#0E4FCC,#1677FF);-webkit-background-clip:text;-webkit-text-fill-color:transparent"
          >CSRCB</span>
          <span class="font-['Inter'] text-[9px] text-slate-400 tracking-[0.18em] mt-0.5">常熟农村商业银行</span>
        </div>
        <div class="w-px h-6 bg-blue-100 mx-1" />
        <span class="font-['Inter'] text-[11px] text-slate-400 tracking-wide hidden sm:block">企业智能 AI 助手</span>
      </div>
      <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-100">
        <svg width="11" height="11" viewBox="0 0 16 16" fill="none" class="text-[#1677FF]">
          <circle cx="8" cy="5" r="3" stroke="currentColor" stroke-width="1.5" />
          <path d="M2 14c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
        <span class="font-['DM_Mono'] text-[10px] text-[#1677FF] tracking-wide">E1024</span>
      </div>
    </div>
  </header>
</template>

<script>
import heroMascot from '@/imports/hero.png'

export default {
  name: 'Navbar',
  data() {
    return { heroMascot }
  },
}
</script>
