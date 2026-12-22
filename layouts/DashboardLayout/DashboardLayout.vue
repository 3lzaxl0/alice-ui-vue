<script setup lang="ts">
import { type Component } from 'vue'
import { useRoute } from 'vue-router'
import AliceSidebar from '../../components/Sidebar/Sidebar.vue'
import AlicePageHeader from '../../components/PageHeader/PageHeader.vue'
import AliceToast from '../../components/Toast/Toast.vue'

defineOptions({
  name: 'AliceDashboardLayout',
})

interface UserRole {
  domainCode: string
  roleName: string
}

withDefaults(
  defineProps<{
    /** Sidebar title */
    sidebarTitle?: string
    /** User name for sidebar display */
    userName?: string
    /** User roles for sidebar display/selection */
    userRoles?: UserRole[]
    /** Currently active domain code */
    activeRoleCode?: string | null
    /** Header title */
    headerTitle?: string
    /** Header description */
    headerDescription?: string
    /** Header icon component */
    headerIcon?: Component
    /** Enable KeepAlive for router-view components */
    persistence?: boolean
    /** Show the global toast notification system in this layout */
    showToast?: boolean
    /** Show theme toggle (sun/moon) in sidebar */
    showThemeToggle?: boolean
    /** Show logout button in sidebar */
    showLogout?: boolean
    /** Transition name for view changes */
    transitionName?: string
    /** Max cached components for KeepAlive */
    keepAliveMax?: number
    /** Whether the header should show a refresh button */
    headerRefreshable?: boolean
    /** Whether the header refresh button is in loading state */
    headerRefreshing?: boolean
    /** Show color picker in sidebar */
    showColorPicker?: boolean
    /** Whether the content section should be scrollable */
    scrollable?: boolean
  }>(),
  {
    sidebarTitle: '',
    userName: '',
    userRoles: () => [],
    activeRoleCode: null,
    persistence: true,
    showToast: true,
    showThemeToggle: true,
    showLogout: true,
    transitionName: 'slide-fade',
    keepAliveMax: 10,
    showColorPicker: false,
    scrollable: false,
  },
)

const emit = defineEmits<{
  (e: 'logout'): void
  (e: 'switchRole', domainCode: string): void
  (e: 'headerRefresh'): void
}>()

const route = useRoute()

function handleLogout() {
  emit('logout')
}

function handleSwitchRole(code: string) {
  emit('switchRole', code)
}
</script>

<template>
  <div class="h-dvh overflow-hidden bg-gray-50 dark:bg-slate-950 flex flex-col lg:flex-row">
    <!-- Navigation Sidebar -->
    <AliceSidebar :title="sidebarTitle" :persistence="persistence" :user-name="userName"
      :active-role-code="activeRoleCode" :user-roles="userRoles" :show-theme-toggle="showThemeToggle"
      :show-logout="showLogout" :show-color-picker="showColorPicker" @logout="handleLogout"
      @switch-role="handleSwitchRole">
      <template #default>
        <slot name="sidebar" />
      </template>

      <template #footer="{ expanded }">
        <slot name="sidebar-footer" v-bind="{ expanded }" />
      </template>
    </AliceSidebar>

    <!-- Main Content Area -->
    <main class="flex-1 min-h-0 transition-all duration-300 relative p-2 md:py-4 md:pe-4 md:ps-1 overflow-hidden lg:h-dvh"
      style="contain: layout;">
      <!-- Floating Card Container -->
      <div
        class="h-full w-full bg-white dark:bg-slate-900 rounded-2xl md:rounded-3xl shadow-md shadow-gray-300/60 dark:shadow-black/60 flex flex-col overflow-hidden relative transition-all duration-300 border-none">
        <!-- Automated Page Header -->
        <slot name="header">
          <AlicePageHeader v-if="headerTitle" :title="headerTitle" :description="headerDescription" :icon="headerIcon"
            :show-refresh="headerRefreshable" :refreshing="headerRefreshing" @refresh="emit('headerRefresh')">
            <template #actions>
              <slot name="header-actions" />
            </template>
          </AlicePageHeader>
        </slot>

        <!-- Viewport / Content Section -->
        <div
          class="px-6 pb-6 pt-4 flex-1 min-h-0 flex flex-col gap-4"
          :class="scrollable ? 'overflow-y-auto custom-scrollbar' : 'overflow-hidden'"
        >
          <slot>
            <!-- Integrated Routing Logic -->
            <RouterView v-slot="{ Component }">
              <transition :name="transitionName" mode="out-in">
                <template v-if="persistence">
                  <KeepAlive :max="keepAliveMax">
                    <component
                      :is="Component"
                      :key="route.fullPath"
                      :class="scrollable ? 'w-full shrink-0' : 'flex-1 min-h-0 flex flex-col'"
                    />
                  </KeepAlive>
                </template>
                <template v-else>
                  <component
                    :is="Component"
                    :key="route.fullPath"
                    :class="scrollable ? 'w-full shrink-0' : 'flex-1 min-h-0 flex flex-col'"
                  />
                </template>
              </transition>
            </RouterView>
          </slot>
        </div>
      </div>
    </main>

    <!-- Global Alice Components -->
    <AliceToast v-if="showToast" />
  </div>
</template>

<style scoped></style>
