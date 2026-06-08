<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { ZoomIn, ZoomOut, RotateCw, RotateCcw, Download, Maximize2, Minimize2, RefreshCw } from 'lucide-vue-next'
import AliceImage from '../Image/Image.vue'
import AliceButton from '../../components/Button/Button.vue'
import AliceDialog from '../Dialog/Dialog.vue'
import AliceSlider from '../Slider/Slider.vue'

defineOptions({ name: 'AliceImagePreview' })

const props = withDefaults(
  defineProps<{
    show: boolean
    src: string | null | undefined
    title?: string
    downloadName?: string
  }>(),
  {
    title: 'Vista Previa de Imagen',
    downloadName: 'imagen',
  }
)

const emit = defineEmits<{
  (e: 'update:show', value: boolean): void
}>()

// ── Transform state ─────────────────────────────────────────────────────────
const zoom = ref(1)
const rotation = ref(0)
const isFullscreen = ref(false)
const isDragging = ref(false)
const dragStart = ref({ x: 0, y: 0 })
const offset = ref({ x: 0, y: 0 })
const lastOffset = ref({ x: 0, y: 0 })

const MIN_ZOOM = 0.25
const MAX_ZOOM = 5
const ZOOM_STEP = 0.25

// ── Transform CSS ────────────────────────────────────────────────────────────
const imageTransform = computed(() =>
  `translate(${offset.value.x}px, ${offset.value.y}px) scale(${zoom.value}) rotate(${rotation.value}deg)`
)

const cursorStyle = computed(() => {
  if (isDragging.value) return 'grabbing'
  if (zoom.value > 1) return 'grab'
  return 'default'
})

// ── Zoom ─────────────────────────────────────────────────────────────────────
function zoomIn() {
  zoom.value = Math.min(MAX_ZOOM, +(zoom.value + ZOOM_STEP).toFixed(2))
}
function zoomOut() {
  if (zoom.value <= MIN_ZOOM) return
  zoom.value = Math.max(MIN_ZOOM, +(zoom.value - ZOOM_STEP).toFixed(2))
  if (zoom.value <= 1) resetOffset()
}

function onWheel(e: WheelEvent) {
  e.preventDefault()
  if (e.deltaY < 0) zoomIn()
  else zoomOut()
}

// ── Rotation ─────────────────────────────────────────────────────────────────
function rotateCw() { rotation.value = (rotation.value + 90) % 360 }
function rotateCcw() { rotation.value = (rotation.value - 90 + 360) % 360 }

// ── Reset ─────────────────────────────────────────────────────────────────────
function resetOffset() { offset.value = { x: 0, y: 0 }; lastOffset.value = { x: 0, y: 0 } }
function resetAll() {
  zoom.value = 1
  rotation.value = 0
  resetOffset()
}

// ── Drag to pan ──────────────────────────────────────────────────────────────
function onMouseDown(e: MouseEvent) {
  if (zoom.value <= 1) return
  isDragging.value = true
  dragStart.value = { x: e.clientX - lastOffset.value.x, y: e.clientY - lastOffset.value.y }
}
function onMouseMove(e: MouseEvent) {
  if (!isDragging.value) return
  offset.value = {
    x: e.clientX - dragStart.value.x,
    y: e.clientY - dragStart.value.y,
  }
}
function onMouseUp() {
  if (isDragging.value) {
    lastOffset.value = { ...offset.value }
    isDragging.value = false
  }
}

// Touch drag
function onTouchStart(e: TouchEvent) {
  if (zoom.value <= 1 || e.touches.length !== 1) return
  const t = e.touches[0]
  isDragging.value = true
  dragStart.value = { x: t.clientX - lastOffset.value.x, y: t.clientY - lastOffset.value.y }
}
function onTouchMove(e: TouchEvent) {
  if (!isDragging.value || e.touches.length !== 1) return
  const t = e.touches[0]
  offset.value = {
    x: t.clientX - dragStart.value.x,
    y: t.clientY - dragStart.value.y,
  }
}
function onTouchEnd() { onMouseUp() }

// ── Download ─────────────────────────────────────────────────────────────────
async function downloadImage() {
  if (!props.src) return
  try {
    const res = await fetch(props.src)
    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url

    // Determine extension from MIME type
    let ext = 'jpg'
    const mimeMap: Record<string, string> = {
      'image/jpeg': 'jpg',
      'image/jpg': 'jpg',
      'image/png': 'png',
      'image/gif': 'gif',
      'image/webp': 'webp',
      'image/svg+xml': 'svg'
    }
    if (blob.type && mimeMap[blob.type]) {
      ext = mimeMap[blob.type]
    } else {
      const cleanUrl = props.src.split('?')[0]
      const urlExt = cleanUrl.split('.').pop()
      if (urlExt && urlExt.length <= 4) {
        ext = urlExt
      }
    }

    a.download = `${props.downloadName}.${ext}`
    a.click()
    URL.revokeObjectURL(url)
  } catch {
    window.open(props.src, '_blank')
  }
}

// ── Fullscreen ────────────────────────────────────────────────────────────────
function toggleFullscreen() {
  isFullscreen.value = !isFullscreen.value
}

// ── Keyboard shortcuts ────────────────────────────────────────────────────────
function handleKeydown(e: KeyboardEvent) {
  if (!props.show) return
  switch (e.key) {
    case '+':
    case '=':        zoomIn(); break
    case '-':        zoomOut(); break
    case 'r':        rotateCw(); break
    case 'R':        rotateCcw(); break
    case '0':        resetAll(); break
    case 'd':        downloadImage(); break
    case 'f':        toggleFullscreen(); break
  }
}

// ── Lifecycle ─────────────────────────────────────────────────────────────────
watch(() => props.show, (val) => {
  if (val) {
    resetAll()
    window.addEventListener('keydown', handleKeydown)
    window.addEventListener('mouseup', onMouseUp)
  } else {
    window.removeEventListener('keydown', handleKeydown)
    window.removeEventListener('mouseup', onMouseUp)
    isFullscreen.value = false
  }
})

// ── Zoom display ──────────────────────────────────────────────────────────────
const zoomPercent = computed(() => Math.round(zoom.value * 100) + '%')
</script>

<template>
  <AliceDialog
    :show="show"
    @update:show="emit('update:show', $event)"
    :title="title"
    :size="isFullscreen ? 'fullscreen' : 'default'"
    hide-footer
    padding="none"
    max-width="max-w-4xl"
    body-class="flex flex-col min-h-[400px] h-full w-full bg-slate-950 overflow-hidden"
  >
    <!-- ── Image stage ───────────────────────────────────────── -->
    <div
      class="flex-1 min-h-[350px] w-full flex items-center justify-center overflow-hidden relative select-none"
      :style="{ cursor: cursorStyle }"
      @mousedown="onMouseDown"
      @mousemove="onMouseMove"
      @mouseup="onMouseUp"
      @touchstart.prevent="onTouchStart"
      @touchmove.prevent="onTouchMove"
      @touchend="onTouchEnd"
      @dragstart.prevent
      @dblclick="zoom > 1 ? resetAll() : zoomIn()"
      @wheel.prevent="onWheel"
    >
      <div
        class="will-change-transform transition-transform duration-100 ease-out flex items-center justify-center w-full h-full"
        :style="{ transform: imageTransform }"
        @dragstart.prevent
      >
        <AliceImage
          :src="src"
          aspect="auto"
          object-fit="contain"
          class="max-w-[95%] max-h-[58vh] object-contain shadow-2xl rounded-sm"
          :draggable="false"
          @dragstart.prevent
        />
      </div>
    </div>

    <!-- ── Bottom toolbar ────────────────────────────────────── -->
    <div class="flex items-center justify-center gap-1.5 p-3 border-t border-slate-800 bg-slate-900/90 backdrop-blur-md shrink-0 flex-wrap">
      <!-- Zoom out -->
      <AliceButton
        design="ghost-subtle"
        size="icon"
        :icon="ZoomOut"
        :disabled="zoom <= MIN_ZOOM"
        @click="zoomOut"
        title="Reducir zoom (-)"
      />

      <!-- Zoom slider -->
      <div class="w-24 shrink-0">
        <AliceSlider
          v-model="zoom"
          :min="MIN_ZOOM"
          :max="MAX_ZOOM"
          :step="ZOOM_STEP"
        />
      </div>

      <!-- Zoom in -->
      <AliceButton
        design="ghost-subtle"
        size="icon"
        :icon="ZoomIn"
        :disabled="zoom >= MAX_ZOOM"
        @click="zoomIn"
        title="Aumentar zoom (+)"
      />

      <span class="text-xs font-bold font-mono text-slate-400 bg-slate-800/60 px-2.5 py-1 rounded-full border border-slate-700/50 min-w-[50px] text-center ml-1">
        {{ zoomPercent }}
      </span>

      <div class="w-px h-5 bg-slate-800 mx-2 shrink-0" />

      <!-- Rotate CCW -->
      <AliceButton
        design="ghost-subtle"
        size="icon"
        :icon="RotateCcw"
        @click="rotateCcw"
        title="Rotar izquierda (Shift+R)"
      />
      <!-- Rotate CW -->
      <AliceButton
        design="ghost-subtle"
        size="icon"
        :icon="RotateCw"
        @click="rotateCw"
        title="Rotar derecha (R)"
      />

      <div class="w-px h-5 bg-slate-800 mx-2 shrink-0" />

      <!-- Reset -->
      <AliceButton
        design="ghost-subtle"
        size="icon"
        :icon="RefreshCw"
        @click="resetAll"
        title="Restablecer (0)"
      />

      <!-- Fullscreen toggle -->
      <AliceButton
        design="ghost-subtle"
        size="icon"
        :icon="isFullscreen ? Minimize2 : Maximize2"
        @click="toggleFullscreen"
        :title="isFullscreen ? 'Ventana normal (F)' : 'Pantalla completa (F)'"
      />

      <div class="w-px h-5 bg-slate-800 mx-2 shrink-0" />

      <!-- Download -->
      <AliceButton
        design="ghost-subtle"
        size="icon"
        variant="primary"
        :icon="Download"
        :disabled="!src"
        @click="downloadImage"
        title="Descargar imagen (D)"
      />
    </div>

  </AliceDialog>
</template>


