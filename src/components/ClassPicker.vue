<script setup>
import { computed, ref } from 'vue'
import { classes } from '../data/game'
import { img } from '../data/site'
import { useInView } from './effects/useInView'

const sec = ref(null)
const { inView, tabVisible } = useInView(sec)
const active = computed(() => inView.value && tabVisible.value)
const c = ref(classes[5])
</script>
<template>
  <section ref="sec" class="section" :class="{ 'is-paused': !active }" :style="{ '--c': c.color }">
    <img class="back" :src="img('map-8.webp')" alt="" loading="lazy"><div class="veil"></div>
    <h2 class="sign">Ten classes</h2>
    <div class="who" aria-live="polite">
      <div class="figure">
        <div class="sparks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <div class="hero-rig"><img :key="c.id" :src="img('class-' + c.id + '.webp')" :alt="c.name + ' with ' + c.weapon.toLowerCase()"></div>
      </div>
      <div class="text">
        <h3>{{ c.name }}</h3>
        <dl><div><dt>Weapon</dt><dd>{{ c.weapon }}</dd></div><div><dt>Strength</dt><dd>{{ c.perk }}</dd></div><div><dt>Blessing for the team</dt><dd>{{ c.bless }}</dd></div></dl>
        <ol><li v-for="([n, t], i) in c.skills" :key="n"><span>Level {{ [1, 8, 20][i] }}</span><div><b>{{ n }}</b><p>{{ t }}</p></div></li></ol>
      </div>
    </div>
    <ul class="row"><li v-for="k in classes" :key="k.id"><button :style="{ '--c': k.color }" :aria-pressed="k.id === c.id" @click="c = k"><img :src="img('face-' + k.id + '.webp')" alt="" loading="lazy"><span>{{ k.name }}</span></button></li></ul>
  </section>
</template>
<style scoped>
.section { color: #fff; } .veil { background: #131b3fc4; }
.who { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 40px; align-items: center; min-height: 600px; }
.figure { position: relative; height: 600px; display: grid; place-items: end center; }
.figure::before { content: ''; position: absolute; width: 78%; height: 15%; bottom: 0; border-radius: 50%; border: 5px solid var(--c); box-shadow: 0 0 34px var(--c), inset 0 0 34px var(--c); animation: aura-pulse 2.6s ease-in-out infinite; }
.sparks { position: absolute; inset: 12% 14% 8%; pointer-events: none; }
.sparks i { position: absolute; bottom: 4%; width: 8px; height: 8px; border-radius: 50%; background: var(--c); box-shadow: 0 0 10px var(--c); animation: spark-up 2.8s ease-out infinite; }
.sparks i:nth-child(1) { left: 18%; animation-delay: 0s; }
.sparks i:nth-child(2) { left: 34%; width: 6px; height: 6px; animation-delay: .6s; }
.sparks i:nth-child(3) { left: 52%; animation-delay: 1.2s; }
.sparks i:nth-child(4) { left: 68%; width: 6px; height: 6px; animation-delay: 1.8s; }
.sparks i:nth-child(5) { left: 82%; animation-delay: .3s; }
.sparks i:nth-child(6) { left: 42%; width: 5px; height: 5px; animation-delay: 2.2s; }
.hero-rig { position: relative; display: grid; place-items: end center; animation: hero-breathe 3.4s ease-in-out infinite; }
.figure img { position: relative; max-height: 580px; width: auto; margin-bottom: 26px; filter: drop-shadow(0 12px 24px color-mix(in srgb, var(--c) 32%, #0a102b)); animation: in .35s cubic-bezier(.2, .9, .3, 1); }
.text { display: grid; gap: 24px; } h3 { font-size: clamp(44px, 6vw, 72px); color: var(--c); filter: saturate(.9) brightness(1.25); }
dl { margin: 0; display: grid; gap: 6px; } dl div { display: grid; grid-template-columns: 190px 1fr; gap: 12px; } dt { color: #c3cdf2; } dd { margin: 0; font-weight: 800; }
ol { display: grid; gap: 16px; } ol li { display: grid; grid-template-columns: 84px 1fr; gap: 16px; align-items: baseline; } ol span { color: #c3cdf2; } ol b { font-weight: 800; font-size: 20px; } ol p { color: #e3e8fb; }
.row { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 10px; margin-top: 34px; }
.row button { width: 100%; display: grid; gap: 6px; justify-items: center; font-weight: 800; font-size: 14px; transition: transform .18s; } .row img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; background: #2a3a78; border: 3px solid transparent; transition: border-color .18s, transform .18s; } .row button:hover img { border-color: #ffffff88; transform: translateY(-3px); } .row button[aria-pressed=true] img { border-color: var(--c); background: color-mix(in srgb, var(--c) 45%, #1b2a5e); transform: translateY(-4px); }
@keyframes in { from { opacity: 0; transform: translateX(-20px) scale(.96); } }
@keyframes hero-breathe { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes aura-pulse { 0%, 100% { transform: scale(1); opacity: .88; } 50% { transform: scale(1.04); opacity: 1; } }
@keyframes spark-up { 0% { transform: translateY(0) scale(.6); opacity: 0; } 20% { opacity: .95; } 100% { transform: translateY(-220px) scale(.2); opacity: 0; } }
@media (max-width: 860px) { .who { grid-template-columns: minmax(0, 1fr); gap: 20px; } .figure { height: 420px; } .figure img { max-height: 400px; } .row { grid-template-columns: repeat(5, minmax(0, 1fr)); } dl div { grid-template-columns: 1fr; gap: 0; } .row button { font-size: 13px; } .sparks i:nth-child(n+5) { display: none; } }
</style>
