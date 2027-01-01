<script setup>
import { ref } from 'vue'
import { news } from '../data/news'
import { img } from '../data/site'
const tabs = Object.keys(news), tab = ref(tabs[0])
function move(e, i) { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const n = (i + d + tabs.length) % tabs.length; tab.value = tabs[n]; e.currentTarget.parentElement.children[n].focus() }
</script>
<template>
  <section class="section">
    <img class="back" :src="img('map-1.webp')" alt="" loading="lazy"><div class="veil"></div>
    <div class="grid">
      <h2 class="sign">News and answers</h2>
      <div class="board">
        <div class="tabs" role="tablist" aria-label="News"><button v-for="(t, i) in tabs" :id="'tab-' + t" :key="t" role="tab" :aria-selected="tab === t" aria-controls="board" :tabindex="tab === t ? 0 : -1" @click="tab = t" @keydown="move($event, i)">{{ t }}</button></div>
        <div id="board" role="tabpanel" :aria-labelledby="'tab-' + tab"><div :key="tab" class="tab-body"><details v-for="(n, i) in news[tab]" :key="tab + i" :open="i === 0"><summary><b>{{ n.title }}</b><time v-if="n.date">{{ n.date }}</time></summary><p>{{ n.text }}</p></details></div></div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.veil { background: #1b2a5e66; }
.grid { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 40px; align-items: start; }
.board { background: var(--paper); border-radius: 18px; overflow: hidden; border: 3px solid var(--ink); box-shadow: 0 10px 0 #1b2a5e33; }
.tabs { display: flex; background: var(--ink); }
.tabs button { position: relative; color: #fff; padding: 15px 24px; font: 400 19px/1 var(--display); transition: background .18s, color .18s; }
.tabs button[aria-selected=true] { background: var(--paper); color: var(--ink); }
.tabs button[aria-selected=true]::after { content: ''; position: absolute; left: 16px; right: 16px; bottom: 0; height: 4px; border-radius: 4px 4px 0 0; background: var(--sun); }
#board { padding: 6px 26px 14px; min-height: 340px; }
.tab-body { animation: tab-slide .22s cubic-bezier(.2, .9, .3, 1); }
details { border-bottom: 2px solid var(--line); } details:last-child { border: 0; }
summary { display: flex; justify-content: space-between; gap: 20px; align-items: baseline; padding: 17px 0; cursor: pointer; list-style: none; } summary::-webkit-details-marker { display: none; } summary b { font-weight: 800; font-size: 18px; } summary:hover b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; }
time { color: var(--ink-soft); font-size: 15px; white-space: nowrap; } details p { padding-bottom: 20px; max-width: 64ch; }
@keyframes tab-slide { from { opacity: 0; transform: translateX(14px); } to { opacity: 1; transform: none; } }
@media (max-width: 860px) { .grid { grid-template-columns: minmax(0, 1fr); gap: 26px; } #board { padding: 4px 18px 10px; } .tabs button { flex: 1; padding: 15px 6px; } summary { flex-direction: column; gap: 2px; } }
</style>
