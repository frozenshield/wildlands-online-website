<script setup>
import { computed, ref } from 'vue'
import { book, giants } from '../data/game'
import { img } from '../data/site'
import { useInView } from './effects/useInView'

const sec = ref(null)
const { inView, tabVisible } = useInView(sec)
const active = computed(() => inView.value && tabVisible.value)
</script>
<template>
  <section ref="sec" class="section" :class="{ 'is-paused': !active }">
    <img class="back" :src="img('map-3.webp')" alt="" loading="lazy"><div class="veil"></div>
    <div class="top"><div class="head"><h2 class="sign">A giant on every map</h2><p class="lead">Three of them share one lair, marked on your map. They come back a minute after they fall.</p></div>
      <div class="book"><h3>Monster book</h3><p>Every monster you defeat is counted. Reach a goal and the bonus is yours forever, for your Master and all your pets.</p><dl><div v-for="[k, r] in book" :key="k"><dt>{{ k }}</dt><dd>{{ r }}</dd></div></dl><small>Attack bonus shown. Tanks give health and helpers give defense instead.</small></div></div>
    <ul class="parade" tabindex="0" aria-label="The eleven giants"><li v-for="(g, idx) in giants" :key="g.id" :style="{ '--d': (idx % 4) * 0.45 + 's' }"><img :src="img('giant-' + g.id + '.webp')" :alt="g.name" loading="lazy"><b class="sign">{{ g.name }}</b><span>Map {{ g.map }}</span></li></ul>
  </section>
</template>
<style scoped>
.section { padding-bottom: 60px; } .veil { background: linear-gradient(#1b2a5e88, #1b2a5e22 60%, #1b2a5e77); }
.top { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 40px; align-items: start; } .head .lead { color: #fff; font-weight: 800; text-shadow: 0 1px 5px var(--ink); }
.book { background: #fff; border: 3px solid var(--ink); border-radius: 18px; padding: 24px 28px; display: grid; gap: 12px; box-shadow: 0 10px 0 #1b2a5e33; } .book h3 { font-size: 32px; } dl { margin: 0; } dl div { display: flex; justify-content: space-between; gap: 16px; padding: 8px 0; border-top: 2px solid var(--line); } dd { margin: 0; font-weight: 800; } small { color: var(--ink-soft); font-size: 15px; }
.parade { display: flex; gap: 8px; overflow-x: auto; margin: 26px calc(var(--edge) * -1) 0; padding: 20px var(--edge) 24px; scroll-snap-type: x proximity; scrollbar-color: #fff #ffffff33; } .parade li { flex: 0 0 clamp(220px, 23vw, 300px); display: grid; justify-items: center; align-content: end; scroll-snap-align: center; } .parade img { height: 280px; width: 100%; object-fit: contain; transform-origin: 50% 100%; filter: drop-shadow(0 12px 14px #131b3f66); animation: giant-idle 3.6s ease-in-out var(--d, 0s) infinite; } .parade b { font: 400 25px/1.2 var(--display); text-align: center; margin-top: 8px; } .parade span { color: #fff; font-weight: 800; text-shadow: 0 1px 4px var(--ink), 0 0 2px var(--ink); }
@keyframes giant-idle { 0%, 100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(-6px) scaleY(1.02); } }
@media (max-width: 860px) { .top { grid-template-columns: minmax(0, 1fr); gap: 0; } }
</style>
