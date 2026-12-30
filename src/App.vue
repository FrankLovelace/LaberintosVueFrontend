<script setup lang="ts">
import { RouterView } from 'vue-router'
import Navbar from '@/components/Navbar.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-ink">
    <Navbar />
    <div class="flex-1">
      <RouterView />
    </div>
    <SiteFooter />
  </div>
</template>
