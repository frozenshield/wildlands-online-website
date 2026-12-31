<script setup>
import { book, giants } from '../data/game'
import { img } from '../data/site'
</script>
<template>
  <section class="section">
    <img class="back" :src="img('map-3.webp')" alt="" loading="lazy"><div class="veil"></div>
    <div class="top"><div class="head"><h2 class="sign">A giant on every map</h2><p class="lead">Three of them share one lair, marked on your map. They come back a minute after they fall.</p></div>
      <div class="book"><h3>Monster book</h3><p>Every monster you defeat is counted. Reach a goal and the bonus is yours forever, for your Master and all your pets.</p><dl><div v-for="[k, r] in book" :key="k"><dt>{{ k }}</dt><dd>{{ r }}</dd></div></dl><small>Attack bonus shown. Tanks give health and helpers give defense instead.</small></div></div>
    <ul class="parade" tabindex="0" aria-label="The eleven giants"><li v-for="g in giants" :key="g.id"><img :src="img('giant-' + g.id + '.webp')" :alt="g.name" loading="lazy"><b class="sign">{{ g.name }}</b><span>Map {{ g.map }}</span></li></ul>
  </section>
</template>
<style scoped>
.section { padding-bottom: 60px; } .veil { background: linear-gradient(#1b2a5e88, #1b2a5e22 60%, #1b2a5e77); }
.top { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 40px; align-items: start; } .head .lead { color: #fff; font-weight: 800; text-shadow: 0 1px 5px var(--ink); }
.book { background: #fff; border: 3px solid var(--ink); border-radius: 18px; padding: 24px 28px; display: grid; gap: 12px; } .book h3 { font-size: 32px; } dl { margin: 0; } dl div { display: flex; justify-content: space-between; gap: 16px; padding: 8px 0; border-top: 2px solid var(--line); } dd { margin: 0; font-weight: 800; } small { color: var(--ink-soft); font-size: 15px; }
.parade { display: flex; gap: 8px; overflow-x: auto; margin: 26px calc(var(--edge) * -1) 0; padding: 20px var(--edge) 24px; scroll-snap-type: x proximity; scrollbar-color: #fff #ffffff33; } .parade li { flex: 0 0 clamp(220px, 23vw, 300px); display: grid; justify-items: center; align-content: end; scroll-snap-align: center; } .parade img { height: 280px; width: 100%; object-fit: contain; } .parade b { font: 400 25px/1.2 var(--display); text-align: center; margin-top: 8px; } .parade span { color: #fff; font-weight: 800; text-shadow: 0 1px 4px var(--ink), 0 0 2px var(--ink); }
@media (max-width: 860px) { .top { grid-template-columns: minmax(0, 1fr); gap: 0; } }
</style>
