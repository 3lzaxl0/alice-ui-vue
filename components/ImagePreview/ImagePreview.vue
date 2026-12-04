<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import {
  ZoomIn,
  ZoomOut,
  RotateCw,
  RotateCcw,
  Download,
  Maximize2,
  Minimize2,
  RefreshCw,
  Sun,
  Moon,
} from 'lucide-vue-next'
import AliceImage from '../Image/Image.vue'
import AliceButton from '../../components/Button/Button.vue'
import AliceDialog from '../Dialog/Dialog.vue'
import AliceSlider from '../Slider/Slider.vue'
import { useTheme } from '../../composables/useTheme'

defineOptions({ name: 'AliceImagePreview' })

const props = withDefaults(
  defineProps<{
    show: boolean
    src: string | null | undefined
    title?: string
    downloadName?: string
    /** Initial canvas background behavior: auto follows app theme, or force light/dark */
    canvasBg?: 'auto' | 'light' | 'dark'
    /** Visual presentation preset: default for photos, signature for digital ink strokes */
    variant?: 'default' | 'signature'
  }>(),
  {
    title: 'Vista Previa de Imagen',
    downloadName: 'imagen',
    canvasBg: 'auto',
    variant: 'default',
  },
)

const emit = defineEmits<{
  (e: 'update:show', value: boolean): void
}>()

const { isDark } = useTheme()

// ── Stage Background State ───────────────────────────────────────────────────
const isStageDark = ref(false)
const userToggledStage = ref(false)

function resolveDefaultStageDark(): boolean {
  if (props.canvasBg === 'light') return false
  if (props.canvasBg === 'dark') return true
  if (props.variant === 'signature') return false
  return isDark.value
}

function toggleStageBg() {
  userToggledStage.value = true
  isStageDark.value = !isStageDark.value
}

// Follow global theme changes unless forced or manually toggled during session
watch(isDark, () => {
  if (!userToggledStage.value && props.canvasBg === 'auto' && props.variant === 'default') {
    isStageDark.value = isDark.value
  }
})

// ── Transform state ──────────────────────────────────────────────────────────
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
const imageTransform = computed(
  () =>
    `translate(${offset.value.x}px, ${offset.value.y}px) scale(${zoom.value}) rotate(${rotation.value}deg)`,
)

const canPan = computed(() => zoom.value > 1 || rotation.value % 180 !== 0)

const cursorStyle = computed(() => {
  if (isDragging.value) return 'grabbing'
  if (canPan.value) return 'grab'
  return 'default'
})

// ── Zoom ─────────────────────────────────────────────────────────────────────
function zoomIn() {
  zoom.value = Math.min(MAX_ZOOM, +(zoom.value + ZOOM_STEP).toFixed(2))
}
function zoomOut() {
  if (zoom.value <= MIN_ZOOM) return
  zoom.value = Math.max(MIN_ZOOM, +(zoom.value - ZOOM_STEP).toFixed(2))
  if (!canPan.value) resetOffset()
}

function onWheel(e: WheelEvent) {
  e.preventDefault()
  if (e.deltaY < 0) zoomIn()
  else zoomOut()
}

// ── Rotation ─────────────────────────────────────────────────────────────────
function rotateCw() {
  rotation.value = (rotation.value + 90) % 360
}
function rotateCcw() {
  rotation.value = (rotation.value - 90 + 360) % 360
}

// ── Reset ────────────────────────────────────────────────────────────────────
function resetOffset() {
  offset.value = { x: 0, y: 0 }
  lastOffset.value = { x: 0, y: 0 }
}
function resetAll() {
  zoom.value = 1
  rotation.value = 0
  resetOffset()
}

// ── Drag to pan ──────────────────────────────────────────────────────────────
function onMouseDown(e: MouseEvent) {
  if (!canPan.value) return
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
  if (!canPan.value || e.touches.length !== 1) return
  const t = e.touches[0]!
  isDragging.value = true
  dragStart.value = { x: t.clientX - lastOffset.value.x, y: t.clientY - lastOffset.value.y }
}
function onTouchMove(e: TouchEvent) {
  if (!isDragging.value || e.touches.length !== 1) return
  const t = e.touches[0]!
  offset.value = {
    x: t.clientX - dragStart.value.x,
    y: t.clientY - dragStart.value.y,
  }
}
function onTouchEnd() {
  onMouseUp()
}

// ── Download ─────────────────────────────────────────────────────────────────
async function downloadImage() {
  if (!props.src) return
  try {
    const res = await fetch(props.src)
    let blob = await res.blob()

    // For signatures, composite onto a clean white background so transparent black ink
    // remains legible in external dark-mode image viewers
    if (props.variant === 'signature') {
      try {
        const bitmap = await createImageBitmap(blob)
        const pad = 24
        const canvas = document.createElement('canvas')
        canvas.width = bitmap.width + pad * 2
        canvas.height = bitmap.height + pad * 2
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, canvas.width, canvas.height)
          ctx.drawImage(bitmap, pad, pad)
          const composed = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob((b) => resolve(b), 'image/png'),
          )
          if (composed) blob = composed
        }
      } catch {
        // Fallback to original blob if canvas compositing is unavailable
      }
    }

    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url

    let ext = 'jpg'
    const mimeMap: Record<string, string> = {
      'image/jpeg': 'jpg',
      'image/jpg': 'jpg',
      'image/png': 'png',
      'image/gif': 'gif',
      'image/webp': 'webp',
      'image/svg+xml': 'svg',
    }
    if (blob.type && mimeMap[blob.type]) {
      ext = mimeMap[blob.type]!
    } else {
      const cleanUrl = (props.src.split('?')[0] ?? '')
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

// ── Fullscreen ───────────────────────────────────────────────────────────────
function toggleFullscreen() {
  isFullscreen.value = !isFullscreen.value
}

// ── Keyboard shortcuts ───────────────────────────────────────────────────────
function handleKeydown(e: KeyboardEvent) {
  if (!props.show) return
  switch (e.key) {
    case '+':
    case '=':
      zoomIn()
      break
    case '-':
      zoomOut()
      break
    case 'r':
      rotateCw()
      break
    case 'R':
      rotateCcw()
      break
    case '0':
      resetAll()
      break
    case 'b':
    case 'B':
      toggleStageBg()
      break
    case 'd':
    case 'D':
      void downloadImage()
      break
    case 'f':
    case 'F':
      toggleFullscreen()
      break
  }
}

// ── Lifecycle ────────────────────────────────────────────────────────────────
watch(
  () => props.show,
  (val) => {
    if (val) {
      resetAll()
      userToggledStage.value = false
      isStageDark.value = resolveDefaultStageDark()
      window.addEventListener('keydown', handleKeydown)
      window.addEventListener('mouseup', onMouseUp)
    } else {
      window.removeEventListener('keydown', handleKeydown)
      window.removeEventListener('mouseup', onMouseUp)
      isFullscreen.value = false
    }
  },
  { immediate: true },
)

watch([() => props.canvasBg, () => props.variant], () => {
  if (!userToggledStage.value) {
    isStageDark.value = resolveDefaultStageDark()
  }
})

// ── Zoom display ─────────────────────────────────────────────────────────────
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
    :body-class="
      isFullscreen
        ? 'flex flex-col h-full w-full overflow-hidden'
        : 'flex flex-col h-[70vh] min-h-[420px] w-full overflow-hidden'
    "
  >
    <!-- ── Image stage ───────────────────────────────────────── -->
    <div
      class="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden relative select-none transition-colors duration-200"
      :class="
        isStageDark
          ? 'bg-slate-950 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-size-[16px_16px]'
          : 'bg-slate-100 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-size-[16px_16px]'
      "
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
        class="will-change-transform transition-transform duration-100 ease-out flex items-center justify-center w-full h-full p-4"
        :style="{ transform: imageTransform }"
        @dragstart.prevent
      >
        <!-- Signature sheet presentation -->
        <div
          v-if="variant === 'signature'"
          class="rounded-2xl px-8 pt-8 pb-5 border transition-colors duration-200 w-full max-w-140 max-h-full flex flex-col items-center"
          :class="
            isStageDark
              ? 'bg-slate-900/95 border-slate-700/80 shadow-2xl'
              : 'bg-white border-slate-200/90 shadow-lg shadow-slate-300/50'
          "
        >
          <div class="w-full h-55 sm:h-65 max-h-[36vh] flex items-center justify-center">
            <AliceImage
              :src="src"
              aspect="auto"
              object-fit="contain"
              class="w-full h-full contrast-125"
              :draggable="false"
              @dragstart.prevent
            />
          </div>
          <div
            class="w-full border-t border-dashed mt-4 pt-2.5 flex items-center justify-center transition-colors duration-200 shrink-0"
            :class="isStageDark ? 'border-slate-700 text-slate-500' : 'border-slate-300 text-slate-400'"
          >
            <span class="text-[10px] font-semibold tracking-widest uppercase">
              Trazo de firma digital
            </span>
          </div>
        </div>

        <!-- Standard image presentation (100% fits full image inside stage) -->
        <AliceImage
          v-else
          :src="src"
          aspect="auto"
          object-fit="contain"
          class="w-full h-full rounded-md"
          :draggable="false"
          @dragstart.prevent
        />
      </div>
    </div>

    <!-- ── Bottom toolbar (theme-aware light / dark) ─────────── -->
    <div
      class="flex items-center justify-center gap-1.5 p-3 border-t border-gray-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shrink-0 flex-wrap transition-colors"
    >
      <!-- Zoom out -->
      <AliceButton
        variant="ghost"
        design="ghost"
        size="icon"
        :icon="ZoomOut"
        :disabled="zoom <= MIN_ZOOM"
        @click="zoomOut"
        title="Reducir zoom (-)"
      />

      <!-- Zoom slider -->
      <div class="w-24 shrink-0">
        <AliceSlider v-model="zoom" :min="MIN_ZOOM" :max="MAX_ZOOM" :step="ZOOM_STEP" />
      </div>

      <!-- Zoom in -->
      <AliceButton
        variant="ghost"
        design="ghost"
        size="icon"
        :icon="ZoomIn"
        :disabled="zoom >= MAX_ZOOM"
        @click="zoomIn"
        title="Aumentar zoom (+)"
      />

      <span
        class="text-xs font-bold font-mono text-slate-700 dark:text-slate-300 bg-gray-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-full border border-gray-200 dark:border-slate-700/60 min-w-13 text-center ml-1"
      >
        {{ zoomPercent }}
      </span>

      <div class="w-px h-5 bg-gray-200 dark:bg-slate-800 mx-1.5 shrink-0" />

      <!-- Rotate CCW -->
      <AliceButton
        variant="ghost"
        design="ghost"
        size="icon"
        :icon="RotateCcw"
        @click="rotateCcw"
        title="Rotar izquierda (Shift+R)"
      />
      <!-- Rotate CW -->
      <AliceButton
        variant="ghost"
        design="ghost"
        size="icon"
        :icon="RotateCw"
        @click="rotateCw"
        title="Rotar derecha (R)"
      />

      <div class="w-px h-5 bg-gray-200 dark:bg-slate-800 mx-1.5 shrink-0" />

      <!-- Stage Background Toggle (Light / Dark) -->
      <AliceButton
        variant="ghost"
        design="ghost"
        size="icon"
        :icon="isStageDark ? Sun : Moon"
        @click="toggleStageBg"
        :title="
          isStageDark
            ? 'Cambiar a fondo claro (B)'
            : 'Cambiar a fondo oscuro (B)'
        "
      />

      <!-- Reset -->
      <AliceButton
        variant="ghost"
        design="ghost"
        size="icon"
        :icon="RefreshCw"
        @click="resetAll"
        title="Restablecer vista (0)"
      />

      <!-- Fullscreen toggle -->
      <AliceButton
        variant="ghost"
        design="ghost"
        size="icon"
        :icon="isFullscreen ? Minimize2 : Maximize2"
        @click="toggleFullscreen"
        :title="isFullscreen ? 'Ventana normal (F)' : 'Pantalla completa (F)'"
      />

      <div class="w-px h-5 bg-gray-200 dark:bg-slate-800 mx-1.5 shrink-0" />

      <!-- Download -->
      <AliceButton
        design="ghost"
        size="icon"
        :icon="Download"
        :disabled="!src"
        @click="downloadImage"
        title="Descargar imagen (D)"
      />
    </div>
  </AliceDialog>
</template>
