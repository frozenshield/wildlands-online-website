<script setup>
import { ref } from 'vue'
import { shots } from '../data/media'
import { img } from '../data/site'
const box = ref(null), at = ref(0)
function show(i) { at.value = i; box.value.showModal() }
function step(d) { at.value = (at.value + d + shots.length) % shots.length }
</script>
<template>
  <section class="section">
    <div class="head"><h2>Straight from the game</h2><p class="lead">No concept art. Every picture comes from the game itself.</p></div>
    <ul><li v-for="(s, i) in shots" :key="s.file" :class="{ big: s.big }"><button @click="show(i)"><img :src="img(s.file + '-m.webp')" :alt="s.text" loading="lazy"></button></li></ul>
    <dialog ref="box" @click.self="box.close()" @keydown.right="step(1)" @keydown.left="step(-1)"><img :key="shots[at].file" :src="img(shots[at].file + '.webp')" :alt="shots[at].text"><div><p>{{ shots[at].text }}</p><button @click="step(-1)">Previous</button><button @click="step(1)">Next</button><button @click="box.close()">Close</button></div></dialog>
  </section>
</template>
<style scoped>
.section { background: var(--cloud); }
ul { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: 172px; gap: 12px; grid-auto-flow: dense; } li.big { grid-column: span 2; grid-row: span 2; } li button { width: 100%; height: 100%; border-radius: 14px; overflow: hidden; display: block; border: 3px solid transparent; transition: transform .2s, border-color .2s, box-shadow .2s; } li button:hover { transform: translateY(-3px); border-color: var(--ink); box-shadow: 0 6px 0 var(--ink); } li img { width: 100%; height: 100%; object-fit: cover; transition: scale .3s; } li button:hover img { scale: 1.04; }
dialog { border: 0; padding: 0; background: var(--night); color: #fff; width: min(1400px, 94vw); max-width: none; border-radius: 16px; overflow: hidden; } dialog[open] { animation: modal-in .22s cubic-bezier(.2, .9, .3, 1); } dialog::backdrop { background: #0a1030d9; } dialog img { width: 100%; max-height: 80vh; object-fit: contain; } dialog div { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; padding: 12px 18px; } dialog p { margin-right: auto; } dialog button { padding: 8px 16px; border: 2px solid #ffffff66; border-radius: 10px; font-weight: 800; } dialog button:hover { background: #ffffff22; }
@keyframes modal-in { from { opacity: 0; transform: scale(.95); } }
@media (max-width: 860px) { ul { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 26vw; gap: 8px; } }
</style>
