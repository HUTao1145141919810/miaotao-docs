<script setup>
import { ref, onMounted } from 'vue'

const open = ref(false)
const canHover = ref(true)

onMounted(() => {
  canHover.value = window.matchMedia('(hover: hover) and (pointer: fine)').matches
})

function onEnter() {
  if (canHover.value) open.value = true
}

function onLeave() {
  if (canHover.value) open.value = false
}

function onClick() {
  if (!canHover.value) open.value = !open.value
}

function onKey(e) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    open.value = !open.value
  }
}
</script>

<template>
  <span
    class="spoiler"
    :class="{ 'spoiler--open': open }"
    role="button"
    tabindex="0"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
    @click="onClick"
    @keydown="onKey"
  >
    <slot />
  </span>
</template>