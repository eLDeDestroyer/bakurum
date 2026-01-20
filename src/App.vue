<template>
  <!-- Full Screen Layout for Protect Page -->
  <div v-if="isProtectPage" class="h-screen w-full bg-gray-100">
    <router-view></router-view>
  </div>

  <!-- Dashboard Layout for other pages -->
  <div v-else class="flex h-screen bg-gray-100">
    <!-- Desktop Sidebar -->
    <div class="hidden md:flex w-64 flex-col bg-white shadow-lg z-10 transition-width duration-300">
      <div class="h-16 flex items-center justify-center border-b border-gray-200">
         <span class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Bakum</span>
      </div>
      <Sidebar />
    </div>

    <!-- Mobile Drawer -->
    <div 
      v-if="isSidebarOpen" 
      class="fixed inset-0 z-50 md:hidden" 
      role="dialog" 
      aria-modal="true"
    >
      <!-- Backdrop -->
      <div 
        class="fixed inset-0 bg-gray-600 bg-opacity-75 transition-opacity" 
        @click="isSidebarOpen = false"
      ></div>

      <!-- Drawer Panel -->
      <div class="relative flex-1 flex flex-col max-w-xs w-full bg-white h-full shadow-xl">
        <Sidebar @close="isSidebarOpen = false" />
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <Navbar @toggle-sidebar="isSidebarOpen = !isSidebarOpen" />
      
      <main class="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 relative">
        <router-view></router-view>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Sidebar from './components/Sidebar.vue'

const route = useRoute()
const isSidebarOpen = ref(false)

const isProtectPage = computed(() => route.path === '/protect' || route.name === 'Protect')
</script>
