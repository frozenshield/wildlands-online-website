<script setup>
import { features } from '../data/game'
import { img } from '../data/site'
</script>
<template>
  <section class="section">
    <div class="head"><h2>Everything in the game</h2><p class="lead">These are the buttons you will find in the menu, and what waits behind each one.</p></div>
    <div v-for="g in features" :key="g.group" class="group">
      <h3>{{ g.group }}</h3>
      <ul><li v-for="[icon, name, text] in g.items" :key="icon"><img :src="img('icon-' + icon + '.webp')" alt="" width="72" height="72" loading="lazy"><div><b>{{ name }}</b><p>{{ text }}</p></div></li></ul>
    </div>
  </section>
</template>
<style scoped>
.section { background: var(--cloud); }
.group { display: grid; grid-template-columns: 170px minmax(0, 1fr); gap: 32px; padding: 36px 0; border-top: 3px solid var(--ink); }
h3 { font-size: 38px; }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr)); gap: 28px 40px; }
li { display: grid; grid-template-columns: 72px 1fr; gap: 18px; align-items: start; } b { font-weight: 800; font-size: 19px; line-height: 1.3; } p { color: #3a4877; line-height: 1.55; } .lead { color: var(--ink); }
@media (max-width: 860px) { .group { grid-template-columns: minmax(0, 1fr); gap: 20px; } li { grid-template-columns: 58px 1fr; gap: 14px; } li img { width: 58px; height: 58px; } }
</style>
