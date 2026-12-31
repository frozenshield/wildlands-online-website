<script setup>
import { ref } from 'vue'
import { summons } from '../data/game'
import { site, img } from '../data/site'
const now = ref(summons[0]), round = ref(0)
function summon(s) { now.value = s; round.value++ }
</script>
<template>
  <section class="hero">
    <img class="back" :src="img('hero.webp')" alt="" fetchpriority="high">
    <div class="copy">
      <h1><span class="sign w1">Wildlands</span><span class="sign w2">Online</span></h1>
      <p class="lead">Throw a card and a legend jumps out. Build a team of three pets, pick one of ten classes and explore eleven maps with everyone else.</p>
      <div class="buttons">
        <a v-if="site.androidUrl" class="cta" :href="site.androidUrl">Get it on Android</a>
        <a class="cta" :class="{ white: site.androidUrl }" href="#features">See the features</a>
        <a class="cta white" href="#roadmap">Road to launch</a>
      </div>
    </div>
    <div class="stage">
      <div :key="round" class="summon">
        <svg class="circle" viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="5"><circle cx="200" cy="200" r="190"/><circle cx="200" cy="200" r="160" stroke-width="3"/><path d="M200 40 338.600 280H61.400zM200 360 61.400 120h277.200z" stroke-width="4"/><circle cx="200" cy="200" r="78" stroke-width="3"/><circle cx="200" cy="200" r="175" stroke-dasharray="4 18" stroke-width="13"/></g></svg>
        <img class="pet" :src="img('pet-' + now.id + '.webp')" :alt="now.name">
      </div>
      <img class="master" :src="img('hero-wizard.webp')" alt="A Wizard casting">
      <img class="master two" :src="img('hero-assassin.webp')" alt="An Assassin in mid-strike">
    </div>
    <div class="hand">
      <p id="hand-label">Pick a card to summon</p>
      <ul aria-labelledby="hand-label">
        <li v-for="s in summons" :key="s.id"><button class="card" :class="[s.tier, { on: s.id === now.id }]" :aria-pressed="s.id === now.id" @click="summon(s)"><img :src="img('pet-' + s.id + '-s.webp')" alt=""><b>{{ s.name }}</b><span>{{ s.tier }}, {{ s.element }}</span></button></li>
      </ul>
      <p class="line" aria-live="polite">{{ now.line }}</p>
    </div>
  </section>
</template>
<style scoped>
.hero { position: relative; isolation: isolate; overflow: hidden; min-height: min(100svh, 1000px); padding: 80px var(--edge) 22px; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); grid-template-rows: 1fr auto; gap: 12px 32px; }
.back { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; object-position: 50% 60%; }
.copy { align-self: center; display: grid; gap: min(22px, 2.2vh); justify-items: start; }
h1 { font: 400 clamp(62px, min(9.4vw, 15.5vh), 138px)/.86 var(--display); display: grid; }
.w1 { rotate: -3deg; transform-origin: 0 100%; } .w2 { rotate: -3deg; color: var(--sun); margin-left: .9em; }
.copy .lead { background: #ffffffe8; padding: 14px 18px; border-radius: 14px; max-width: 46ch; }
.buttons { display: flex; flex-wrap: wrap; gap: 14px; }
.stage { position: relative; align-self: end; min-height: clamp(320px, 46vw, 600px); grid-row: 1 / span 2; grid-column: 2; }
.summon { position: absolute; inset: 0; display: grid; place-items: center; }
.circle { position: absolute; width: 96%; bottom: -14%; color: #fff6c9; transform: rotateX(72deg); filter: drop-shadow(0 0 10px #ffd34d); animation: open .7s cubic-bezier(.2, .8, .2, 1) both; }
.pet { position: relative; width: 108%; max-width: none; animation: rise .75s cubic-bezier(.2, 1.3, .4, 1) .12s both; }
.master { position: absolute; height: 52%; width: auto; bottom: -4%; left: -9%; } .master.two { left: auto; right: -5%; height: 47%; bottom: -5%; scale: -1 1; }
.hand { align-self: end; display: grid; gap: 10px; padding-bottom: 6px; }
.hand p { color: #fff; font-weight: 800; text-shadow: 0 1px 4px var(--ink), 0 0 2px var(--ink); }
.hand ul { display: flex; gap: 12px; }
.card { width: 124px; padding: 8px 8px 10px; background: #fff; border: 4px solid #e98a12; border-radius: 12px; text-align: left; line-height: 1.2; box-shadow: 0 5px 0 #1b2a5e; transition: translate .2s, rotate .2s; display: grid; gap: 3px; height: 100%; align-content: start; }
.card.Divine { border-color: #d92c40; } .card b { font-size: 14px; } .card span { font-size: 13px; color: var(--ink-soft); }
.card img { width: 100%; aspect-ratio: 1.5; object-fit: contain; background: var(--cloud); border-radius: 6px; }
.card:hover { translate: 0 -8px; } .card.on { translate: 0 -12px; rotate: -3deg; } .line { min-height: 1.65em; }
@keyframes open { from { transform: rotateX(72deg) scale(.1) rotate(-120deg); opacity: 0; } to { transform: rotateX(72deg) scale(1) rotate(0); } }
@keyframes rise { from { transform: translateY(22%) scale(.25); opacity: 0; filter: brightness(3); } to { transform: none; filter: none; } }
@media (max-width: 860px) {
  .hero { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto; padding-top: 84px; gap: 18px; } .stage { grid-row: auto; grid-column: auto; min-height: 82vw; } .copy { order: 1; } .stage { order: 2; } .hand { order: 3; }
  h1 { font-size: 19vw; } .hand ul { gap: 8px; } .hand li { flex: 1; min-width: 0; } .card { width: 100%; padding: 6px; } .card b { font-size: 13px; }
}
</style>
