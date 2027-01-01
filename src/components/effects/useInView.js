import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Tracks whether a section is visible in the viewport, whether the page tab
 * is active, and whether the user prefers reduced motion.
 */
export function useInView(targetRef, options = { threshold: 0.05 }) {
  const inView = ref(false)
  const seen = ref(false)
  const tabVisible = ref(typeof document === 'undefined' ? true : document.visibilityState === 'visible')
  const reducedMotion = ref(false)

  let observer = null
  let mq = null

  function onVisibility() {
    tabVisible.value = document.visibilityState === 'visible'
  }

  function onMotionChange(e) {
    reducedMotion.value = e.matches
  }

  onMounted(() => {
    mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotion.value = mq.matches
    mq.addEventListener('change', onMotionChange)
    document.addEventListener('visibilitychange', onVisibility)

    if (targetRef.value && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          inView.value = entry.isIntersecting
          if (entry.isIntersecting) seen.value = true
        }
      }, options)
      observer.observe(targetRef.value)
    } else {
      inView.value = true
      seen.value = true
    }
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    mq?.removeEventListener('change', onMotionChange)
    document.removeEventListener('visibilitychange', onVisibility)
  })

  return { inView, seen, tabVisible, reducedMotion }
}
