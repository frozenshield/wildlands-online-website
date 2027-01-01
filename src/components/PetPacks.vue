<script setup>
import { computed, ref } from 'vue'
import { legends, packs } from '../data/game'
import { img } from '../data/site'
import { useInView } from './effects/useInView'

const sec = ref(null)
const { inView, tabVisible } = useInView(sec)
const active = computed(() => inView.value && tabVisible.value)
const pick = ref(legends[0])
</script>
<template>
  <section ref="sec" class="section" :class="{ 'is-paused': !active }">
    <div class="head"><h2>51 pets to collect</h2><p class="lead">Pets come out of packs, and the chance of each one is always on the table before you open it.</p></div>
    <div class="show">
      <figure :class="pick.tier">
        <div class="pet-stage">
          <span class="aura" aria-hidden="true"></span>
          <img :key="pick.id" :src="img('pet-' + pick.id + '.webp')" :alt="pick.name" loading="lazy">
        </div>
        <figcaption><b>{{ pick.name }}</b><span :class="pick.tier">{{ pick.tier === 'Divine' ? 'SSR+ Divine' : 'SSR' }}</span></figcaption>
      </figure>
      <ul class="cards"><li v-for="(p, idx) in legends" :key="p.id"><button :class="p.tier" :style="{ '--sheen-d': (idx % 5) * 0.65 + 's' }" :aria-pressed="p.id === pick.id" :aria-label="p.name" @click="pick = p"><img :src="img('pet-' + p.id + '-s.webp')" alt="" loading="lazy"></button></li></ul>
    </div>
    <div class="table"><table><thead><tr><th>Pack</th><th>Price</th><th>Your chance</th></tr></thead><tbody><tr v-for="p in packs" :key="p.id"><th scope="row"><i :style="{ background: p.color }"></i>{{ p.name }}</th><td>{{ p.price }}</td><td>{{ p.odds }}</td></tr></tbody></table></div>
  </section>
</template>
<style scoped>
.section { background: linear-gradient(#8fd2ff, #d9f0ff 62%); }
.show { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 36px; align-items: center; margin-bottom: 44px; }
figure { margin: 0; position: relative; display: grid; justify-items: center; }
.pet-stage { position: relative; width: 100%; display: grid; place-items: center; animation: pet-bob 3.2s ease-in-out infinite; }
.aura { position: absolute; width: 62%; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, #e98a1244, transparent 70%); pointer-events: none; animation: aura-breathe 3s ease-in-out infinite; }
figure.Divine .aura { background: radial-gradient(circle, #d92c404a, transparent 70%); }
figure img { position: relative; height: clamp(280px, 40vw, 500px); width: 100%; object-fit: contain; filter: drop-shadow(0 12px 16px #1b2a5e33); animation: pop .4s cubic-bezier(.2, 1.3, .4, 1); }
figcaption { display: flex; gap: 14px; align-items: center; flex-wrap: wrap; justify-content: center; } figcaption b { font: 400 34px/1.1 var(--display); } figcaption span { color: #fff; font-weight: 800; padding: 3px 12px; border-radius: 8px; } span.Divine { background: #c51f35; } span.SSR { background: #a85a00; }
.cards { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
.cards button { position: relative; overflow: hidden; width: 100%; aspect-ratio: .78; background: #fff; border: 5px solid var(--ssr); border-radius: 12px; padding: 6px; display: grid; place-items: center; transition: translate .15s, box-shadow .15s; }
.cards button::after { content: ''; position: absolute; inset: -20% -60%; background: linear-gradient(115deg, transparent 38%, #ffffffb8 50%, transparent 62%); transform: translateX(-110%); animation: foil-shine 4.8s ease-in-out var(--sheen-d, 0s) infinite; pointer-events: none; }
.cards button.Divine { border-color: var(--divine); }
.cards button:hover { translate: 0 -5px; }
.cards button[aria-pressed=true] { background: var(--sun); translate: 0 -5px; box-shadow: 0 6px 0 var(--ink); }
.cards img { width: 100%; height: 100%; object-fit: contain; min-height: 0; }
.table { overflow-x: auto; background: #fff; border: 3px solid var(--ink); border-radius: 16px; } table { width: 100%; border-collapse: collapse; } th, td { text-align: left; padding: 13px 22px; border-bottom: 2px solid var(--line); vertical-align: top; } tbody tr:last-child > * { border: 0; } thead th { color: var(--ink-soft); font-weight: 500; } tbody th { font-weight: 800; white-space: nowrap; } td:nth-child(2) { white-space: nowrap; } i { display: inline-block; width: 14px; height: 19px; border-radius: 3px; margin-right: 12px; vertical-align: -3px; }
@keyframes pop { from { transform: scale(.6); opacity: 0; } }
@keyframes pet-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
@keyframes aura-breathe { 0%, 100% { transform: scale(.94); opacity: .7; } 50% { transform: scale(1.06); opacity: 1; } }
@keyframes foil-shine { 0%, 62% { transform: translateX(-110%); } 86%, 100% { transform: translateX(110%); } }
@media (max-width: 860px) { .show { grid-template-columns: minmax(0, 1fr); } .cards { grid-template-columns: repeat(5, 1fr); gap: 8px; } .cards button { border-width: 4px; padding: 2px; } .cards button:not([aria-pressed=true])::after { animation: none; } thead { display: none; } table, tbody { display: block; } tr { display: grid; grid-template-columns: 1fr auto; gap: 2px 12px; padding: 12px 16px; border-bottom: 2px solid var(--line); } tbody tr:last-child { border: 0; } th, td { padding: 0; border: 0; } td:nth-child(3) { grid-column: 1 / -1; color: var(--ink-soft); } }
</style>
