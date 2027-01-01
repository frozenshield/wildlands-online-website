<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { links } from '../data/nav'
import { site } from '../data/site'
const here = ref('home'), open = ref(false), scrolled = ref(false)
let eye
function onScroll() { scrolled.value = window.scrollY > 24 }
onMounted(() => {
  eye = new IntersectionObserver((seen) => { for (const s of seen) if (s.isIntersecting) here.value = s.target.id }, { rootMargin: '-45% 0px -50% 0px' })
  for (const [id] of links) { const el = document.getElementById(id); if (el) eye.observe(el) }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => { eye?.disconnect(); window.removeEventListener('scroll', onScroll) })
</script>
<template>
  <header class="top" :class="{ scrolled }">
    <a class="logo sign" href="#home">Wildlands Online</a>
    <button class="burger" :aria-expanded="open" aria-controls="menu" @click="open = !open">{{ open ? 'Close' : 'Menu' }}</button>
    <nav id="menu" :class="{ open }" aria-label="Page">
      <a v-for="[id, name] in links" :key="id" :href="'#' + id" :aria-current="here === id ? 'true' : undefined" @click="open = false"><i aria-hidden="true"></i>{{ name }}</a>
    </nav>
    <a v-if="site.androidUrl" class="get" :href="site.androidUrl">Get it on Android</a>
  </header>
</template>
<style scoped>
.top { position: fixed; inset: 0 0 auto; z-index: 20; display: flex; align-items: center; gap: 24px; height: 60px; padding: 0 24px; background: var(--ink); color: #fff; transition: box-shadow .25s ease; }
.top.scrolled { box-shadow: 0 6px 22px #0b123066; }
.logo { font: 400 24px/1 var(--display); text-decoration: none; white-space: nowrap; margin-right: auto; -webkit-text-stroke: 0; color: var(--sun); }
nav { display: flex; gap: 4px; }
nav a { display: flex; align-items: center; gap: 8px; padding: 8px 11px; font-weight: 800; font-size: 15px; text-decoration: none; border-radius: 8px; transition: background .15s; }
nav a:hover { background: #ffffff1f; }
/* a little card marks where you are */
nav i { width: 9px; height: 13px; border: 2px solid currentColor; border-radius: 2px; transform: rotate(8deg); opacity: .55; transition: transform .25s cubic-bezier(.2, 1.4, .4, 1), background .2s, opacity .2s; }
nav a[aria-current] { color: var(--sun); } nav a[aria-current] i { background: var(--sun); opacity: 1; transform: rotate(-6deg) scale(1.18); }
.get { background: var(--sun); color: var(--ink); padding: 9px 16px; border-radius: 10px; font-weight: 800; text-decoration: none; }
.burger { display: none; font-weight: 800; padding: 8px 14px; border: 2px solid #ffffff66; border-radius: 10px; }
@media (max-width: 1060px) {
  .top { padding: 0 16px; gap: 12px; } .burger { display: block; order: 3; }
  nav { display: none; position: absolute; inset: 60px 0 auto; background: var(--ink); padding: 8px 16px 20px; grid-template-columns: 1fr 1fr; border-top: 2px solid #ffffff1f; } nav.open { display: grid; } nav a { padding: 12px 10px; font-size: 17px; }
}
@media (min-width: 1500px) {
  nav { position: fixed; left: 22px; top: 50%; transform: translateY(-50%); flex-direction: column; background: var(--ink); padding: 10px 8px; border-radius: 14px; box-shadow: 0 8px 24px #0b123055; }
}
</style>
