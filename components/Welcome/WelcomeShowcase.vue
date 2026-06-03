<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceWelcome } from '@shared/alice-ui'
import { LayoutDashboard, BookOpen, Settings, FileText, Users, Layers } from 'lucide-vue-next'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()

const mockItems = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard, description: 'Vista general y analíticas.', color: 'primary' },
  { label: 'Documentos', to: '/docs', icon: BookOpen, description: 'Ver manuales y especificaciones.', color: 'success' },
  { label: 'Ajustes', to: '/settings', icon: Settings, description: 'Configurar preferencias.', color: 'warning' },
  { label: 'Reportes', to: '/reports', icon: FileText, description: 'Historial e informes.', color: 'error' },
  { label: 'Usuarios', to: '/users', icon: Users, description: 'Administrar accesos.', color: 'info' },
  { label: 'Proyectos', to: '/projects', icon: Layers, description: 'Gestor de proyectos.', color: 'default' },
]
</script>

<template>
  <div class="w-full">
    <AliceWelcome
      :user-name="stateProps.userName || 'Alexander'"
      :items="mockItems"
    />
  </div>
</template>
