<script setup>
import { ref } from 'vue'
import { mounts } from '../data/game'
import { img } from '../data/site'
const tier = ref(mounts[0])
</script>
<template>
  <section class="section">
    <div class="head"><h2>48 mounts to ride</h2><p class="lead">Get the same mount again and it earns a star and runs a little faster. Rare ones glow, SSR and Divine ones leave light behind them.</p></div>
    <div class="tabs"><button v-for="t in mounts" :key="t.tier" :aria-pressed="t.tier === tier.tier" :style="t.tier === tier.tier ? { background: t.color, color: '#fff' } : { color: t.color }" @click="tier = t">{{ t.tier }} <span>{{ t.count }}</span></button></div>
    <p class="pack"><b>{{ tier.speed }}% faster than on foot.</b> {{ tier.pack }} {{ tier.note }}</p>
    <ul :key="tier.tier" :style="{ '--tier': tier.color }"><li v-for="[name, file] in tier.list" :key="name"><img :src="img(file + '.webp')" :alt="name" loading="lazy"><b>{{ name }}</b></li></ul>
  </section>
</template>
<style scoped>
.section { background: linear-gradient(#d9f0ff, #c9efaf 78%, #a5dc85); }
.tabs { display: flex; flex-wrap: wrap; gap: 10px; } .tabs button { font: 400 21px/1 var(--display); min-height: 50px; padding: 0 20px; background: #fff; border: 3px solid var(--ink); border-radius: 12px; } .tabs span { opacity: .75; margin-left: 4px; }
.pack { margin: 18px 0 26px; max-width: 78ch; }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 30px 18px; } li { display: grid; justify-items: center; align-content: end; gap: 8px; text-align: center; } li img { height: 190px; width: 100%; object-fit: contain; object-position: bottom; filter: drop-shadow(0 7px 5px #1b2a5e40); } li b { font: 400 20px/1.2 var(--display); border-bottom: 4px solid var(--tier); }
@media (max-width: 860px) { ul { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 12px; } li img { height: 130px; } li b { font-size: 17px; } .tabs button { font-size: 17px; padding: 0 13px; min-height: 46px; } }
</style>
