<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'

const tracks = [
  { src: '/music/01.mp3?v=2', title: 'What do you want more than a Happy ending?', artist: 'Apo11o program / 大瀬良あい / 安月名莉子' },
  { src: '/music/02.mp3?v=2', title: 'Retribution ~ Cycle of Redemption ~', artist: 'Ardolf vs. Daily天利' },
  { src: '/music/03.mp3?v=2', title: 'True Home, True World (2023 Rework)', artist: '816ThreeNumbers' }
]

const KEY = 'miaozi:bgm'
const HINT_KEY = 'miaozi:bgm:hint'

const idx = ref(0)
const playing = ref(false)
const wantsPlay = ref(false)
const audioEl = ref(null)

const marqueeEl = ref(null)
const marqueeOverflow = ref(false)
const marqueeShift = ref(0)

const showHint = ref(false)
let hintTimer = null

const marqueeStyle = computed(() => {
  if (!marqueeOverflow.value) return {}
  const dist = Math.abs(marqueeShift.value)
  const dur = Math.min(24, Math.max(6, dist / 26))
  return { '--bgm-shift': `${marqueeShift.value}px`, '--bgm-dur': `${dur.toFixed(1)}s` }
})

function measureMarquee () {
  nextTick(() => {
    const box = marqueeEl.value
    if (!box) return
    const inner = box.firstElementChild
    if (!inner) return
    const over = inner.scrollWidth - box.clientWidth
    marqueeOverflow.value = over > 2
    marqueeShift.value = over > 2 ? -(over + 2) : 0
  })
}

function hideHint () {
  if (!showHint.value) return
  showHint.value = false
  clearTimeout(hintTimer)
  try { localStorage.setItem(HINT_KEY, '1') } catch {}
}

onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}')
    if (typeof saved.index === 'number' && saved.index >= 0 && saved.index < tracks.length) {
      idx.value = saved.index
    }
  } catch {}
  if (audioEl.value) audioEl.value.volume = 0.45
  syncMediaSession()
  measureMarquee()
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    document.fonts.ready.then(measureMarquee)
  }
  window.addEventListener('resize', measureMarquee)
  try {
    if (!localStorage.getItem(HINT_KEY)) {
      showHint.value = true
      hintTimer = setTimeout(hideHint, 8000)
    }
  } catch {}
})

onUnmounted(() => {
  clearTimeout(hintTimer)
  window.removeEventListener('resize', measureMarquee)
})

watch(idx, async () => {
  try { localStorage.setItem(KEY, JSON.stringify({ index: idx.value })) } catch {}
  syncMediaSession()
  measureMarquee()
  if (!wantsPlay.value) return
  await nextTick()
  const a = audioEl.value
  if (!a) return
  try {
    await a.play()
  } catch {
    playing.value = false
    wantsPlay.value = false
  }
})

function onPlay () {
  playing.value = true
  wantsPlay.value = true
}

function onPause () {
  const a = audioEl.value
  // 自然播完时浏览器会置 paused 并可能派发 pause，这里保留"想继续听"的意图
  if (a && a.ended) return
  playing.value = false
  wantsPlay.value = false
}

async function onEnded () {
  wantsPlay.value = true
  next()
  await nextTick()
  const a = audioEl.value
  if (!a || !wantsPlay.value || !a.paused) return
  try {
    await a.play()
  } catch {
    playing.value = false
    wantsPlay.value = false
  }
}

async function toggle () {
  const a = audioEl.value
  if (!a) return
  hideHint()
  if (a.paused) {
    try {
      await a.play()
    } catch {
      playing.value = false
      wantsPlay.value = false
    }
  } else {
    a.pause()
  }
}

function next () {
  hideHint()
  idx.value = (idx.value + 1) % tracks.length
}

function prev () {
  idx.value = (idx.value - 1 + tracks.length) % tracks.length
}

function syncMediaSession () {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: tracks[idx.value].title,
      artist: tracks[idx.value].artist,
      album: 'Phigros'
    })
    navigator.mediaSession.setActionHandler('play', () => toggle())
    navigator.mediaSession.setActionHandler('pause', () => toggle())
    navigator.mediaSession.setActionHandler('nexttrack', next)
    navigator.mediaSession.setActionHandler('previoustrack', prev)
  } catch {}
}
</script>

<template>
  <div class="bgm" :class="{ 'is-playing': playing }">
    <audio
      ref="audioEl"
      :src="tracks[idx].src"
      preload="auto"
      @ended="onEnded"
      @play="onPlay"
      @pause="onPause"
      @loadedmetadata="measureMarquee"
    />

    <div v-if="showHint" class="bgm__hint" @click="hideHint">点击按钮播放背景音乐</div>

    <button
      class="bgm__toggle"
      type="button"
      :aria-label="playing ? '暂停背景音乐' : '播放背景音乐'"
      :title="playing ? '暂停' : '播放背景音乐'"
      @click="toggle"
    >
      <svg v-if="playing" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" />
      </svg>
      <svg v-else viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 5v14l11-7z" fill="currentColor" />
      </svg>
    </button>

    <span class="bgm__title" :title="`${tracks[idx].title} — ${tracks[idx].artist}｜《Phigros》Pigeon Games`">
      <span class="bgm__label">BGM</span>
      <span ref="marqueeEl" class="bgm__viewport">
        <span class="bgm__text" :class="{ 'is-scrolling': marqueeOverflow }" :style="marqueeStyle">{{ tracks[idx].title }}</span>
      </span>
    </span>

    <button class="bgm__next" type="button" aria-label="下一首" title="下一首" @click="next">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 5v14l9-7z" fill="currentColor" />
        <path d="M17 5h2v14h-2z" fill="currentColor" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.bgm {
  position: fixed;
  left: 20px;
  bottom: 20px;
  z-index: 40;
  display: flex;
  align-items: center;
  gap: 2px;
  max-width: calc(100vw - 40px);
  padding: 6px 10px 6px 6px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(10px);
  font-size: 12px;
  line-height: 1;
  opacity: 0.85;
  transition: opacity 0.2s, box-shadow 0.2s;
}

.bgm:hover {
  opacity: 1;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.12);
}

.bgm button {
  display: grid;
  place-items: center;
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  color: var(--vp-c-text-2);
  transition: color 0.2s, background-color 0.2s;
}

.bgm button:hover {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-default-soft);
}

.bgm svg {
  width: 15px;
  height: 15px;
}

.bgm__toggle {
  color: var(--vp-c-brand-1) !important;
}

.bgm__title {
  display: flex;
  align-items: center;
  min-width: 0;
  margin: 0 4px 0 6px;
  color: var(--vp-c-text-3);
}

.bgm__label {
  flex: none;
  margin-right: 6px;
  color: var(--vp-c-text-2);
  letter-spacing: 0.06em;
}

.bgm__viewport {
  overflow: hidden;
  width: 170px;
}

.bgm__text {
  display: inline-block;
  white-space: nowrap;
  will-change: transform;
}

.bgm__text.is-scrolling {
  animation: bgm-marquee var(--bgm-dur, 12s) ease-in-out infinite alternate;
}

.is-playing .bgm__title {
  color: var(--vp-c-text-2);
}

@keyframes bgm-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(var(--bgm-shift, 0)); }
}

.bgm__hint {
  position: absolute;
  left: 0;
  bottom: calc(100% + 10px);
  display: none;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  color: var(--vp-c-text-2);
  font-size: 12px;
  white-space: nowrap;
  animation: bgm-hint-in 0.24s ease-out;
}

.bgm__hint::after {
  content: '';
  position: absolute;
  left: 16px;
  top: 100%;
  width: 7px;
  height: 7px;
  margin-top: -4px;
  border-right: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
  transform: rotate(45deg);
}

@keyframes bgm-hint-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
  .bgm {
    left: 12px;
    right: auto;
    bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    max-width: calc(100vw - 76px);
    gap: 0;
    padding: 4px 8px 4px 4px;
    opacity: 0.94;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  }

  .bgm button {
    width: 36px;
    height: 36px;
  }

  .bgm svg {
    width: 16px;
    height: 16px;
  }

  .bgm__title {
    flex: 1 1 auto;
    min-width: 0;
    max-width: 36vw;
    margin: 0 4px;
    font-size: 12px;
  }

  .bgm__label {
    margin-right: 4px;
    font-size: 11px;
  }

  .bgm__viewport {
    width: auto;
    min-width: 0;
    flex: 1;
  }

  .bgm__hint {
    display: block;
    font-size: 12px;
  }
}
</style>