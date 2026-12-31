<script setup>
import { ref } from 'vue'
import { classes } from '../data/game'
import { img } from '../data/site'
const c = ref(classes[5])
</script>
<template>
  <section class="section" :style="{ '--c': c.color }">
    <img class="back" :src="img('map-8.webp')" alt="" loading="lazy"><div class="veil"></div>
    <h2 class="sign">Ten classes</h2>
    <div class="who" aria-live="polite">
      <div class="figure"><img :key="c.id" :src="img('class-' + c.id + '.webp')" :alt="c.name + ' with ' + c.weapon.toLowerCase()"></div>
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
.figure { position: relative; height: 600px; display: grid; place-items: end center; } .figure::before { content: ''; position: absolute; width: 78%; height: 15%; bottom: 0; border-radius: 50%; border: 5px solid var(--c); box-shadow: 0 0 34px var(--c), inset 0 0 34px var(--c); }
.figure img { position: relative; max-height: 580px; width: auto; margin-bottom: 26px; animation: in .35s ease-out; }
.text { display: grid; gap: 24px; } h3 { font-size: clamp(44px, 6vw, 72px); color: var(--c); filter: saturate(.9) brightness(1.25); }
dl { margin: 0; display: grid; gap: 6px; } dl div { display: grid; grid-template-columns: 190px 1fr; gap: 12px; } dt { color: #c3cdf2; } dd { margin: 0; font-weight: 800; }
ol { display: grid; gap: 16px; } ol li { display: grid; grid-template-columns: 84px 1fr; gap: 16px; align-items: baseline; } ol span { color: #c3cdf2; } ol b { font-weight: 800; font-size: 20px; } ol p { color: #e3e8fb; }
.row { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 10px; margin-top: 34px; }
.row button { width: 100%; display: grid; gap: 6px; justify-items: center; font-weight: 800; font-size: 14px; } .row img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; background: #2a3a78; border: 3px solid transparent; } .row button:hover img { border-color: #ffffff88; } .row button[aria-pressed=true] img { border-color: var(--c); background: color-mix(in srgb, var(--c) 45%, #1b2a5e); }
@keyframes in { from { opacity: 0; transform: translateX(-24px); } }
@media (max-width: 860px) { .who { grid-template-columns: minmax(0, 1fr); gap: 20px; } .figure { height: 420px; } .figure img { max-height: 400px; } .row { grid-template-columns: repeat(5, minmax(0, 1fr)); } dl div { grid-template-columns: 1fr; gap: 0; } .row button { font-size: 13px; } }
</style>
