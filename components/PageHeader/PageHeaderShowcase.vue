<script setup lang="ts">
import { ref } from 'vue'
import { AlicePageHeader, AliceButton, AliceContainer } from '@shared/alice-ui'
import { Users, BarChart2, FileText, Settings } from 'lucide-vue-next'

const isRefreshing = ref(false)

function handleRefresh() {
  isRefreshing.value = true
  setTimeout(() => (isRefreshing.value = false), 1500)
}
</script>

<template>
  <div class="flex flex-col gap-4">

    <!-- Ejemplo 1: Sólo título -->
    <AliceContainer padding="sm" border-style="dashed">
      <AlicePageHeader title="Reportes Generales" />
    </AliceContainer>

    <!-- Ejemplo 2: Con ícono y descripción -->
    <AliceContainer padding="sm" border-style="dashed">
      <AlicePageHeader
        title="Gestión de Usuarios"
        description="Administra los usuarios y permisos del sistema."
        :icon="Users"
      />
    </AliceContainer>

    <!-- Ejemplo 3: Con acciones y refresh -->
    <AliceContainer padding="sm" border-style="dashed">
      <AlicePageHeader
        title="Dashboard"
        description="Vista general de métricas en tiempo real."
        :icon="BarChart2"
        :show-refresh="true"
        :refreshing="isRefreshing"
        @refresh="handleRefresh"
      >
        <template #actions>
          <AliceButton variant="primary" size="sm">Exportar</AliceButton>
          <AliceButton variant="success" size="sm">Filtros</AliceButton>
        </template>
      </AlicePageHeader>
    </AliceContainer>

    <!-- Ejemplo 4: Refresh en carga -->
    <AliceContainer padding="sm" border-style="dashed">
      <AlicePageHeader
        title="Sincronizando..."
        description="Actualizando datos del servidor."
        :icon="FileText"
        :show-refresh="true"
        :refreshing="true"
      >
        <template #actions>
          <AliceButton variant="info" design="ghost-subtle" size="sm" :icon="Settings">
            Configurar
          </AliceButton>
        </template>
      </AlicePageHeader>
    </AliceContainer>

  </div>
</template>
