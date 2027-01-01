<script setup>
import { computed, ref } from 'vue'
import { site, img } from '../data/site'
import { links } from '../data/nav'
import { useInView } from './effects/useInView'

const foot = ref(null)
const { inView, tabVisible } = useInView(foot)
const active = computed(() => inView.value && tabVisible.value)
</script>
<template>
  <footer ref="foot" :class="{ 'is-paused': !active }">
    <div class="line"><img v-for="(n, idx) in ['Puffbun', 'Honeyhog', 'Sporetoad', 'Shardling', 'Frostcub', 'Ashwhelp', 'Galepup', 'Dawnlion']" :key="n" :src="img('wild-' + n + '.webp')" :style="{ '--d': (idx % 4) * 0.35 + 's' }" alt="" loading="lazy"></div>
    <div class="in">
      <p class="logo">Wildlands Online</p>
      <nav aria-label="Footer"><a v-for="[id, name] in links" :key="id" :href="'#' + id">{{ name }}</a></nav>
      <p class="more"><a v-for="s in site.social" :key="s.name" :href="s.url">{{ s.name }}</a><a v-if="site.email" :href="'mailto:' + site.email">{{ site.email }}</a><a v-if="site.privacyUrl" :href="site.privacyUrl">Privacy policy</a></p>
      <p class="small">Free to play, with optional purchases in the game after launch. The game is still being tested, so details can change.</p>
    </div>
  </footer>
</template>
<style scoped>
footer { background: var(--ink); color: #fff; } .line { display: flex; justify-content: center; align-items: flex-end; gap: 6px; background: linear-gradient(#a9dcff 78%, #58b368 78%); padding: 40px 16px 14px; overflow: hidden; } .line img { width: clamp(70px, 10vw, 128px); animation: wild-bob 2.6s ease-in-out var(--d, 0s) infinite; }
.in { padding: 44px var(--edge) 60px; display: grid; gap: 18px; justify-items: start; } .logo { font: 400 34px/1 var(--display); color: var(--sun); } nav, .more { display: flex; flex-wrap: wrap; gap: 8px 22px; } a { font-weight: 800; text-decoration: none; } a:hover { text-decoration: underline; text-underline-offset: 4px; } .small { color: #c3cdf2; max-width: 70ch; font-size: 15px; }
@keyframes wild-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@media (max-width: 700px) { .line img:nth-child(n + 6) { display: none; } }
</style>
