<script setup lang="ts">
import { AliceImage, AliceFlex, AliceCard, AliceText, AliceRow, AliceCol } from '@shared/alice-ui'
import { AlertCircle } from 'lucide-vue-next'

const sampleImages = {
  nature: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500&auto=format&fit=crop&q=80',
  architecture: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&auto=format&fit=crop&q=80',
  tech: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&auto=format&fit=crop&q=80',
}
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">
    
    <!-- Introducción -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Imágenes Inteligentes (Image)</AliceText>
        <AliceText variant="body" color="muted">
          El componente AliceImage gestiona de forma transparente la carga asíncrona de imágenes, mostrando skeletons o spinners animados. 
          Además, incluye un menú contextual incorporado (haz clic derecho sobre cualquier imagen) que permite al usuario copiarla al portapapeles o descargarla de forma directa.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Galería de Relaciones de Aspecto -->
    <AliceCard radius="xl" title="Relaciones de Aspecto (Aspect Ratio)">
      <AliceRow gap="md" collapse-at="md">
        
        <AliceCol :span="1">
          <AliceFlex direction="col" gap="xs">
            <AliceText variant="subtitle" weight="semibold">Video (16:9)</AliceText>
            <div class="border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden shadow-xs">
              <AliceImage :src="sampleImages.nature" aspect="video" />
            </div>
          </AliceFlex>
        </AliceCol>

        <AliceCol :span="1">
          <AliceFlex direction="col" gap="xs">
            <AliceText variant="subtitle" weight="semibold">Cuadrado (1:1)</AliceText>
            <div class="border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden shadow-xs">
              <AliceImage :src="sampleImages.architecture" aspect="square" />
            </div>
          </AliceFlex>
        </AliceCol>

      </AliceRow>
    </AliceCard>

    <!-- Modos de Ajuste (Object Fit) -->
    <AliceCard radius="xl" title="Modos de Ajuste (Object Fit)">
      <AliceRow gap="md" collapse-at="md">
        
        <AliceCol :span="1">
          <AliceFlex direction="col" gap="xs">
            <AliceText variant="subtitle" weight="semibold">Fit: Cover (Corta para rellenar)</AliceText>
            <div class="h-48 border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden">
              <AliceImage :src="sampleImages.tech" object-fit="cover" aspect="auto" class="h-full" />
            </div>
          </AliceFlex>
        </AliceCol>

        <AliceCol :span="1">
          <AliceFlex direction="col" gap="xs">
            <AliceText variant="subtitle" weight="semibold">Fit: Contain (Escala sin cortar)</AliceText>
            <div class="h-48 border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950">
              <AliceImage :src="sampleImages.tech" object-fit="contain" aspect="auto" class="h-full" />
            </div>
          </AliceFlex>
        </AliceCol>

      </AliceRow>
    </AliceCard>

    <!-- Manejo de Errores y Fallbacks -->
    <AliceCard radius="xl" title="Errores y Personalización de Fallback">
      <AliceRow gap="md" collapse-at="md">
        
        <AliceCol :span="1">
          <AliceFlex direction="col" gap="xs">
            <AliceText variant="subtitle" weight="semibold">Fallback Estándar (Sin URL)</AliceText>
            <div class="aspect-video border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden">
              <AliceImage :src="null" aspect="video" />
            </div>
          </AliceFlex>
        </AliceCol>

        <AliceCol :span="1">
          <AliceFlex direction="col" gap="xs">
            <AliceText variant="subtitle" weight="semibold">Fallback Slot Enriquecido (URL errónea)</AliceText>
            <div class="aspect-video border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden">
              <AliceImage src="https://ruta-invalida-ejemplo/imagen.jpg" aspect="video">
                <template #fallback>
                  <AliceFlex direction="col" align="center" justify="center" gap="xs" class="h-full w-full bg-red-50/50 dark:bg-red-950/20 text-red-500">
                    <AlertCircle :size="24" />
                    <AliceText variant="caption" color="error" weight="semibold">ERROR AL CARGAR RECURSO</AliceText>
                  </AliceFlex>
                </template>
              </AliceImage>
            </div>
          </AliceFlex>
        </AliceCol>

      </AliceRow>
    </AliceCard>

  </AliceFlex>
</template>
