<script setup>
import { ref } from 'vue'
import { maps } from '../data/game'
import { img } from '../data/site'
const m = ref(maps[1])
</script>
<template>
  <section class="section">
    <img :key="m.n" class="back" :src="img('map-' + m.n + '.webp')" :alt="m.name" loading="lazy"><div class="veil"></div>
    <h2 class="sign">Eleven maps, level 1 to 110</h2>
    <div class="place" aria-live="polite"><h3 class="sign">{{ m.name }}</h3><p>{{ m.sub }}</p><dl><div><dt>For</dt><dd>{{ m.level }}</dd></div><div><dt>World boss</dt><dd>{{ m.boss }}</dd></div></dl></div>
    <ol><li v-for="k in maps" :key="k.n"><button :aria-pressed="k.n === m.n" :aria-label="k.name" @click="m = k"><img :src="img('map-' + k.n + '-s.webp')" alt="" loading="lazy"><span>{{ k.n }}</span></button></li></ol>
  </section>
</template>
<style scoped>
.section { min-height: min(100svh, 940px); display: grid; grid-template-rows: auto 1fr auto; gap: 24px; } .back { animation: fade .5s; } .veil { background: linear-gradient(#1b2a5e80, transparent 32%, transparent 48%, #131b3fd9); }
.place { align-self: end; color: #fff; display: grid; gap: 8px; } h3 { font-size: clamp(42px, 6.4vw, 84px); line-height: 1; } .place p { font-size: 20px; font-weight: 800; text-shadow: 0 1px 6px var(--ink); }
dl { margin: 0; display: flex; flex-wrap: wrap; gap: 6px 36px; text-shadow: 0 1px 6px var(--ink); } dl div { display: flex; gap: 10px; } dt { color: #dfe7ff; } dd { margin: 0; font-weight: 800; }
ol { display: grid; grid-template-columns: repeat(11, minmax(0, 1fr)); gap: 8px; } button { position: relative; display: block; width: 100%; border-radius: 12px; overflow: hidden; border: 4px solid #fff; } button img { width: 100%; aspect-ratio: 1; object-fit: cover; } button span { position: absolute; left: 0; bottom: 0; background: #fff; font: 400 17px/1 var(--display); padding: 5px 9px 3px 6px; border-radius: 0 9px 0 0; } button:hover { border-color: #ffe28f; } button[aria-pressed=true] { border-color: var(--sun); } button[aria-pressed=true] span { background: var(--sun); }
@keyframes fade { from { opacity: 0; } }
@media (max-width: 860px) { ol { grid-template-columns: repeat(6, minmax(0, 1fr)); } .section { min-height: 780px; } }
</style>
