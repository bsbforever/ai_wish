<template>
  <div class="fixed inset-0 overflow-hidden pointer-events-none">
    <svg
      v-for="s in sparkles"
      :key="s.id"
      class="sparkle-star"
      :style="{
        left: s.x + '%',
        top: s.y + '%',
        width: s.size + 'px',
        height: s.size + 'px',
        '--dur': s.dur + 's',
        '--delay': s.delay + 's',
      }"
      viewBox="0 0 24 24"
    >
      <path d="M12 2 L13.5 9.5 L21 12 L13.5 14.5 L12 22 L10.5 14.5 L3 12 L10.5 9.5 Z" :fill="s.color" />
    </svg>
  </div>
</template>

<script>
const COLORS = ['#ffffff', '#BAD8FF', '#ffffff', '#A8E6D8', '#BAD8FF']

export default {
  name: 'SparkleField',
  data() {
    return {
      sparkles: Array.from({ length: 36 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 12 + 6,
        dur: Math.random() * 3 + 2,
        delay: Math.random() * 4,
        color: COLORS[i % 5],
      })),
    }
  },
}
</script>
