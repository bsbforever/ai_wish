<template>
  <div class="min-h-full bg-page font-['Inter'] relative overflow-x-hidden">
    <SparkleField />
    <Navbar />
    <div class="relative z-10 max-w-2xl mx-auto px-4 py-8 pb-16">
      <TabBar :active="tab" @change="onTabChange" />
      <HallPage v-if="tab === 'hall'" @post-wish="goToSubmit" />
      <MyWishesPage v-else />
    </div>
  </div>
</template>

<script>
import SparkleField from './components/SparkleField.vue'
import Navbar from './components/Navbar.vue'
import TabBar from './components/TabBar.vue'
import HallPage from './components/HallPage.vue'
import MyWishesPage from './components/MyWishesPage.vue'

export default {
  name: 'App',
  components: { SparkleField, Navbar, TabBar, HallPage, MyWishesPage },
  data() {
    return { tab: 'hall' }
  },
  methods: {
    onTabChange(t) {
      this.tab = t
    },
    goToSubmit() {
      this.tab = 'mine'
      setTimeout(() => {
        const el = document.getElementById('submit-form')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 80)
    },
  },
}
</script>
