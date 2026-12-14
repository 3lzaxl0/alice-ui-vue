<script setup lang="ts">
import { ref } from 'vue'
import { AliceImage, AliceImagePreview, AliceFlex, AliceCard, AliceText, AliceRow, AliceCol, AliceBadge } from '@shared/alice-ui'

const signatureSvgDataUrl =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 140" width="420" height="140">
      <path d="M36 96 C64 24, 96 22, 92 92 C88 122, 122 46, 152 62 C176 74, 158 106, 192 84 C218 68, 240 44, 258 76 C272 100, 304 54, 344 74 C362 82, 378 78, 392 70" fill="none" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M52 114 Q210 100 374 110" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
    </svg>`,
  )

const photos: Array<{
  title: string
  thumb: string
  full: string
  downloadName: string
  variant?: 'default' | 'signature'
}> = [
  {
    title: 'Lago en las Montañas',
    thumb: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300&auto=format&fit=crop&q=80',
    full: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
    downloadName: 'lago-montana',
  },
  {
    title: 'Edificios Modernos',
    thumb: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&auto=format&fit=crop&q=80',
    full: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80',
    downloadName: 'edificios-modernos',
  },
  {
    title: 'Circuitos y Tecnología',
    thumb: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&auto=format&fit=crop&q=80',
    full: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80',
    downloadName: 'circuito-tecnologia',
  },
  {
    title: 'Firma Digital (variant="signature")',
    thumb: signatureSvgDataUrl,
    full: signatureSvgDataUrl,
    downloadName: 'firma-colaborador',
    variant: 'signature',
  },
]

const activePhoto = ref<typeof photos[0] | null>(null)
const showPreview = ref(false)

function openPreview(photo: typeof photos[0]) {
  activePhoto.value = photo
  showPreview.value = true
}

const shortcuts = [
  { key: 'Scroll', action: 'Zoom in / out' },
  { key: '+  /  -', action: 'Zoom in / out' },
  { key: 'R', action: 'Rotar 90° derecha' },
  { key: 'Shift+R', action: 'Rotar 90° izquierda' },
  { key: 'B', action: 'Alternar fondo claro / oscuro' },
  { key: 'F', action: 'Pantalla completa' },
  { key: 'D', action: 'Descargar imagen' },
  { key: '0', action: 'Restablecer vista' },
  { key: 'Esc', action: 'Cerrar visor' },
]
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">

    <!-- Intro -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Visor de Imágenes Avanzado</AliceText>
        <AliceText variant="body" color="muted">
          Visor modal minimalista con controles completos: zoom (rueda y slider), rotación en ambos sentidos,
          modo pantalla completa, descarga directa y arrastre para desplazar cuando hay zoom activo.
          Haz clic en cualquier miniatura para probarlo.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Gallery -->
    <AliceCard radius="xl" title="Galería Interactiva (Haz clic para ampliar)">
      <AliceRow gap="md" collapse-at="md" class="py-4">
        <AliceCol v-for="photo in photos" :key="photo.title" :span="1">
          <AliceFlex direction="col" gap="xs" class="group cursor-zoom-in" @click="openPreview(photo)">
            <div class="border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden shadow-xs transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-lg">
              <AliceImage :src="photo.thumb" aspect="video" />
            </div>
            <AliceText variant="caption" color="muted" weight="semibold" class="text-center group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {{ photo.title }}
            </AliceText>
          </AliceFlex>
        </AliceCol>
      </AliceRow>
    </AliceCard>

    <!-- Keyboard shortcuts reference -->
    <AliceCard radius="xl" title="Atajos de Teclado">
      <AliceRow gap="sm" collapse-at="sm" class="py-2">
        <AliceCol v-for="sc in shortcuts" :key="sc.key" :span="1">
          <AliceFlex align="center" gap="sm" class="py-1">
            <AliceBadge variant="primary" size="sm" :label="sc.key" />
            <AliceText variant="caption" color="muted">{{ sc.action }}</AliceText>
          </AliceFlex>
        </AliceCol>
      </AliceRow>
    </AliceCard>

  </AliceFlex>

  <!-- Modal de vista previa global -->
  <AliceImagePreview
    v-model:show="showPreview"
    :src="activePhoto?.full"
    :title="activePhoto?.title || 'Vista Previa'"
    :variant="activePhoto?.variant || 'default'"
    :download-name="activePhoto?.downloadName"
  />
</template>
