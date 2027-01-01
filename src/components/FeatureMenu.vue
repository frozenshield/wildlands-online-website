<script setup>
import { computed, ref } from 'vue'
import { features } from '../data/game'
import { img } from '../data/site'
import { useInView } from './effects/useInView'

const sec = ref(null)
const { inView, seen, tabVisible } = useInView(sec)
const active = computed(() => inView.value && tabVisible.value)
</script>
<template>
  <section ref="sec" class="section" :class="{ seen, 'is-paused': !active }">
    <div class="head"><h2>Everything in the game</h2><p class="lead">These are the buttons you will find in the menu, and what waits behind each one.</p></div>
    <div v-for="g in features" :key="g.group" class="group">
      <h3>{{ g.group }}</h3>
      <ul>
        <li v-for="([icon, name, text], idx) in g.items" :key="icon" :class="{ gold: icon === 'portal' }" :style="{ '--d': Math.min(idx, 6) * 45 + 'ms' }">
          <div class="ico">
            <img :src="img('icon-' + icon + '.webp')" alt="" width="72" height="72" loading="lazy">
            <span v-if="icon === 'portal'" class="gold-dust" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
          </div>
          <div><b>{{ name }}</b><p>{{ text }}</p></div>
        </li>
      </ul>
    </div>
  </section>
</template>
<style scoped>
.section { background: var(--cloud); }
.group { display: grid; grid-template-columns: 170px minmax(0, 1fr); gap: 32px; padding: 36px 0; border-top: 3px solid var(--ink); }
h3 { font-size: 38px; }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr)); gap: 28px 40px; }
li { display: grid; grid-template-columns: 72px 1fr; gap: 18px; align-items: start; }
.ico { position: relative; width: 72px; height: 72px; }
.ico img { transition: transform .22s cubic-bezier(.2, 1.4, .4, 1); }
li:hover .ico img { transform: translateY(-4px) scale(1.06); }
.seen li .ico img { animation: ico-pop .42s cubic-bezier(.2, 1.35, .4, 1) var(--d, 0ms) backwards; }
.gold-dust { position: absolute; inset: -10px; pointer-events: none; }
.gold-dust i { position: absolute; width: 7px; height: 7px; border-radius: 50%; background: var(--sun); box-shadow: 0 0 6px #ffb800; animation: mote 2.4s ease-in-out infinite; }
.gold-dust i:nth-child(1) { left: 8%; top: 18%; animation-delay: 0s; }
.gold-dust i:nth-child(2) { right: 6%; top: 12%; width: 5px; height: 5px; animation-delay: .5s; }
.gold-dust i:nth-child(3) { left: 20%; bottom: 6%; width: 6px; height: 6px; animation-delay: 1.1s; }
.gold-dust i:nth-child(4) { right: 14%; bottom: 10%; animation-delay: 1.6s; }
.gold-dust i:nth-child(5) { left: 48%; top: -4%; width: 5px; height: 5px; animation-delay: .85s; }
b { font-weight: 800; font-size: 19px; line-height: 1.3; } p { color: #3a4877; line-height: 1.55; } .lead { color: var(--ink); }
@keyframes ico-pop { from { transform: scale(.82); } to { transform: none; } }
@keyframes mote {
  0%, 100% { transform: translateY(0) scale(.6); opacity: .25; }
  50% { transform: translateY(-9px) scale(1.15); opacity: 1; }
}
@media (max-width: 860px) {
  .group { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  li { grid-template-columns: 58px 1fr; gap: 14px; }
  .ico, li img { width: 58px; height: 58px; }
  .gold-dust i:nth-child(n+4) { display: none; }
}
</style>
