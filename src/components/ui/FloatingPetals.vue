<script setup>
import { onMounted, onBeforeUnmount, useTemplateRef } from 'vue'
import gsap from 'gsap'

const props = defineProps({
  count: { type: Number, default: 10 },
  tone: { type: String, default: 'leaf' }, // leaf | groom | bride
})

const petals = Array.from({ length: props.count }, (_, i) => ({
  id: i,
  left: 4 + Math.random() * 92,
  size: 6 + Math.random() * 10,
  delay: Math.random() * 8,
  duration: 10 + Math.random() * 8,
  drift: (Math.random() - 0.5) * 60,
  spin: (Math.random() - 0.5) * 180,
  opacity: 0.25 + Math.random() * 0.35,
}))

const rootRef = useTemplateRef('root')
let ctx

onMounted(() => {
  ctx = gsap.context((self) => {
    const els = self.selector('.petal')
    els.forEach((el, i) => {
      const p = petals[i]
      gsap.fromTo(
        el,
        { y: '-10vh', x: 0, rotate: 0, opacity: 0 },
        {
          y: '110vh',
          x: p.drift,
          rotate: p.spin,
          opacity: p.opacity,
          duration: p.duration,
          delay: p.delay,
          repeat: -1,
          ease: 'sine.inOut',
        }
      )
    })
  }, rootRef.value)
})

onBeforeUnmount(() => ctx && ctx.revert())
</script>

<template>
  <div ref="root" class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <span
      v-for="p in petals"
      :key="p.id"
      class="petal absolute top-0 rounded-full"
      :class="{
        'bg-leaf-soft': tone === 'leaf',
        'bg-groom-soft': tone === 'groom',
        'bg-bride-soft': tone === 'bride',
      }"
      :style="{ left: p.left + '%', width: p.size + 'px', height: p.size + 'px' }"
    />
  </div>
</template>
