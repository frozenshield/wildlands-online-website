<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  /** 'burst' for HeroSummon, or weather preset: 'petals' | 'snow' | 'embers' | 'fireflies' | 'sparkles' | 'motes' | 'dust' */
  mode: { type: String, default: 'motes' },
  color: { type: String, default: '#ffc93c' },
  active: { type: Boolean, default: true },
  reducedMotion: { type: Boolean, default: false },
  trigger: { type: Number, default: 0 }
})

const canvas = ref(null)
let ctx = null
let raf = 0
let particles = []
let width = 0
let height = 0
let lastTime = 0

function isMobile() {
  return typeof window !== 'undefined' && window.innerWidth <= 768
}

function makeParticle(spawnAnywhere = true) {
  const mobile = isMobile()
  const w = width || 390
  const h = height || 600

  if (props.mode === 'burst') {
    const cx = w * 0.5
    const cy = h * 0.58
    const angle = -Math.PI + Math.random() * Math.PI * 1.15 - Math.PI * 0.075
    const speed = (mobile ? 110 : 150) + Math.random() * (mobile ? 150 : 230)
    return {
      x: cx + (Math.random() - 0.5) * 44,
      y: cy + (Math.random() - 0.5) * 20,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 40,
      size: 3 + Math.random() * 5,
      life: 0,
      maxLife: 0.65 + Math.random() * 0.55,
      kind: Math.random() > 0.35 ? 'spark' : 'ring',
      color: Math.random() > 0.3 ? props.color : '#fff6c9'
    }
  }

  if (props.mode === 'petals') {
    return {
      x: Math.random() * w,
      y: spawnAnywhere ? Math.random() * h : -16,
      vx: 14 + Math.random() * 24,
      vy: 28 + Math.random() * 28,
      size: 5 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 2.2,
      sway: Math.random() * Math.PI * 2,
      alpha: 0.65 + Math.random() * 0.3
    }
  }

  if (props.mode === 'snow') {
    return {
      x: Math.random() * w,
      y: spawnAnywhere ? Math.random() * h : -12,
      vx: -10 + Math.random() * 20,
      vy: 26 + Math.random() * 34,
      size: 2 + Math.random() * 3.5,
      sway: Math.random() * Math.PI * 2,
      alpha: 0.55 + Math.random() * 0.4
    }
  }

  if (props.mode === 'embers') {
    return {
      x: Math.random() * w,
      y: spawnAnywhere ? Math.random() * h : h + 14,
      vx: -14 + Math.random() * 28,
      vy: -(34 + Math.random() * 44),
      size: 2 + Math.random() * 3.5,
      sway: Math.random() * Math.PI * 2,
      alpha: 0.7 + Math.random() * 0.3
    }
  }

  if (props.mode === 'fireflies') {
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 18,
      vy: (Math.random() - 0.5) * 14,
      size: 2.2 + Math.random() * 2.8,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.4 + Math.random() * 0.55
    }
  }

  // sparkles / motes / dust
  return {
    x: Math.random() * w,
    y: spawnAnywhere ? Math.random() * h : h + 10,
    vx: (Math.random() - 0.5) * 14,
    vy: -(12 + Math.random() * 20),
    size: 2 + Math.random() * 3,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.45 + Math.random() * 0.45
  }
}

function seedParticles() {
  if (!width || !height) return
  const mobile = isMobile()
  if (props.mode === 'burst') {
    const count = mobile ? 16 : 30
    particles = Array.from({ length: count }, () => makeParticle(false))
    return
  }
  const counts = {
    petals: mobile ? 14 : 28,
    snow: mobile ? 18 : 38,
    embers: mobile ? 16 : 32,
    fireflies: mobile ? 12 : 24,
    sparkles: mobile ? 12 : 24,
    motes: mobile ? 10 : 20
  }
  const n = counts[props.mode] ?? (mobile ? 10 : 20)
  particles = Array.from({ length: n }, () => makeParticle(true))
}

function resize() {
  const el = canvas.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  width = rect.width
  height = rect.height
  el.width = Math.max(1, Math.floor(width * dpr))
  el.height = Math.max(1, Math.floor(height * dpr))
  ctx = el.getContext('2d')
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

function step(now) {
  if (!ctx || !props.active || props.reducedMotion) {
    raf = 0
    return
  }
  const dt = Math.min(0.05, (now - (lastTime || now)) / 1000)
  lastTime = now

  ctx.clearRect(0, 0, width, height)

  if (props.mode === 'burst') {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]
      p.life += dt
      if (p.life >= p.maxLife) {
        particles.splice(i, 1)
        continue
      }
      p.vy += 260 * dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      const t = 1 - p.life / p.maxLife
      ctx.globalAlpha = t
      ctx.fillStyle = p.color
      if (p.kind === 'spark') {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * t, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.strokeStyle = p.color
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 1.4, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
    ctx.globalAlpha = 1
    if (particles.length > 0) {
      raf = requestAnimationFrame(step)
    } else {
      raf = 0
    }
    return
  }

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]
    if (props.mode === 'petals') {
      p.sway += dt * 1.8
      p.x += (p.vx + Math.sin(p.sway) * 16) * dt
      p.y += p.vy * dt
      p.rot += p.vrot * dt
      if (p.y > height + 20 || p.x > width + 20) Object.assign(p, makeParticle(false))
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = '#ffb7d5'
      ctx.beginPath()
      ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    } else if (props.mode === 'snow') {
      p.sway += dt * 1.4
      p.x += (p.vx + Math.sin(p.sway) * 12) * dt
      p.y += p.vy * dt
      if (p.y > height + 16) Object.assign(p, makeParticle(false))
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fill()
    } else if (props.mode === 'embers') {
      p.sway += dt * 2.4
      p.x += (p.vx + Math.sin(p.sway) * 18) * dt
      p.y += p.vy * dt
      if (p.y < -16) Object.assign(p, makeParticle(false))
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = p.size > 3.6 ? '#ffc93c' : '#ff6b35'
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fill()
    } else if (props.mode === 'fireflies') {
      p.phase += dt * 2.2
      p.x += p.vx * dt
      p.y += p.vy * dt
      if (p.x < -10) p.x = width + 10
      if (p.x > width + 10) p.x = -10
      if (p.y < -10) p.y = height + 10
      if (p.y > height + 10) p.y = -10
      ctx.globalAlpha = p.alpha * (0.45 + 0.55 * Math.sin(p.phase))
      ctx.fillStyle = props.color
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fill()
    } else {
      p.phase += dt * 2
      p.x += p.vx * dt
      p.y += p.vy * dt
      if (p.y < -14) Object.assign(p, makeParticle(false))
      ctx.globalAlpha = p.alpha * (0.5 + 0.5 * Math.sin(p.phase))
      ctx.fillStyle = props.color
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.globalAlpha = 1
  raf = requestAnimationFrame(step)
}

function start() {
  if (props.reducedMotion || !props.active) return
  if (!raf) {
    lastTime = 0
    raf = requestAnimationFrame(step)
  }
}

function stop() {
  if (raf) {
    cancelAnimationFrame(raf)
    raf = 0
  }
}

onMounted(() => {
  resize()
  seedParticles()
  start()
  window.addEventListener('resize', resize, { passive: true })
})

watch(() => [props.active, props.reducedMotion], ([act, red]) => {
  if (act && !red) {
    if (particles.length === 0 && props.mode !== 'burst') seedParticles()
    start()
  } else {
    stop()
    if (red && ctx) ctx.clearRect(0, 0, width, height)
  }
})

watch(() => props.mode, () => {
  seedParticles()
  start()
})

watch(() => props.trigger, () => {
  if (props.mode === 'burst' && !props.reducedMotion && props.active) {
    seedParticles()
    start()
  }
})

onBeforeUnmount(() => {
  stop()
  window.removeEventListener('resize', resize)
})
</script>
<template>
  <canvas ref="canvas" class="fx-canvas" aria-hidden="true"></canvas>
</template>
<style scoped>
.fx-canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }
</style>
