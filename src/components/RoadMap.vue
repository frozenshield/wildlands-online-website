<script setup>
import { computed, ref } from 'vue'
import { roadmap, stateName } from '../data/roadmap'
import { img } from '../data/site'
import { useInView } from './effects/useInView'

const sec = ref(null)
const { inView, tabVisible } = useInView(sec)
const active = computed(() => inView.value && tabVisible.value)
</script>
<template>
  <section ref="sec" class="section" :class="{ 'is-paused': !active }">
    <img class="back" :src="img('map-11.webp')" alt="" loading="lazy"><div class="veil"></div>
    <div class="head"><h2 class="sign">Road to launch</h2><p class="lead">Steps in order, without dates. A step is finished when it is good, not when a calendar says so.</p></div>
    <ol><li v-for="s in roadmap" :key="s.title" :class="s.state"><span class="stone" aria-hidden="true"><svg v-if="s.state === 'done'" viewBox="0 0 24 24"><path d="m5 12.500 4.500 4.500L19 7.500" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div class="step"><p class="state">{{ stateName[s.state] }}</p><h3>{{ s.title }}</h3><ul><li v-for="t in s.items" :key="t">{{ t }}</li></ul></div><img v-if="s.state === 'now'" class="walker" :src="img('class-swift.webp')" alt="Swift, standing at the current step" loading="lazy"></li></ol>
  </section>
</template>
<style scoped>
.veil { background: linear-gradient(#1b2a5e99, #1b2a5e4d); } .lead { color: #fff; font-weight: 800; text-shadow: 0 1px 5px var(--ink); }
ol { position: relative; display: grid; gap: 26px; max-width: 900px; margin: 0 auto; }
ol > li { position: relative; display: grid; grid-template-columns: 60px minmax(0, 1fr); gap: 26px; align-items: start; }
/* the trail: solid where we have been, dashed where we are going */
ol > li:not(:last-child)::before { content: ''; position: absolute; left: 25px; top: 46px; bottom: -40px; width: 10px; background: var(--sun); border: 3px solid var(--ink); border-width: 0 3px; } ol > li:not(.done):not(:last-child)::before { background: none; border: 0; border-left: 8px dotted #fff; left: 26px; filter: drop-shadow(0 0 2px var(--ink)); }
.stone { position: relative; width: 60px; height: 60px; border-radius: 50%; border: 4px solid var(--ink); background: #fff; display: grid; place-items: center; } .stone svg { width: 34px; } .done .stone { background: var(--sun); } .now .stone { background: var(--coral); box-shadow: 0 0 0 8px #ff5d6c66; }
.now .stone::after { content: ''; position: absolute; inset: -10px; border-radius: 50%; border: 3px solid var(--coral); animation: beacon 2s ease-out infinite; pointer-events: none; }
.step { background: #fff; border-radius: 16px; padding: 18px 26px 22px; } .state { font-weight: 800; color: var(--ink-soft); font-size: 15px; } .now .step { border: 4px solid var(--coral); padding-right: 170px; } .now .state { color: #c22b3c; } h3 { font-size: 30px; margin: 2px 0 10px; } .step ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 2px 28px; } .step li { padding-left: 18px; position: relative; } .step li::before { content: ''; position: absolute; left: 0; top: .55em; width: 7px; height: 10px; border-radius: 2px; background: var(--sky); rotate: 8deg; }
.later .step { background: #ffffffd1; } .walker { position: absolute; right: 26px; bottom: 6px; height: 118%; width: auto; animation: walker-bob 3s ease-in-out infinite; }
@keyframes beacon { 0% { transform: scale(.85); opacity: .85; } 100% { transform: scale(1.45); opacity: 0; } }
@keyframes walker-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
@media (max-width: 700px) { ol > li { grid-template-columns: 40px minmax(0, 1fr); gap: 14px; } .stone { width: 40px; height: 40px; } .stone svg { width: 22px; } ol > li:not(:last-child)::before { left: 15px; } ol > li:not(.done):not(:last-child)::before { left: 16px; } .now .step { padding-right: 26px; } .walker { display: none; } .step { padding: 14px 18px 18px; } }
</style>
