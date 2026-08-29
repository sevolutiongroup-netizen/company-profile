<script setup>
import { ref } from 'vue'

const isOpen = ref(false)
const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Contact Us', href: '#contact' },
]
</script>

<template>
  <header class="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
      <!-- Logo -->
      <a href="#home" class="flex items-center gap-2">
        <div class="w-10 h-10 bg-navy-900 rounded flex items-center justify-center">
          <span class="text-gold-500 font-heading font-bold text-lg">K</span>
        </div>
        <div class="leading-tight">
          <div class="font-heading font-bold text-navy-900 text-base">PT King Offset Prima</div>
          <div class="text-[10px] text-slate-500 uppercase tracking-widest">Premium Printing</div>
        </div>
      </a>

      <!-- Desktop Menu -->
      <nav class="hidden md:flex items-center gap-8">
        <a
          v-for="item in navItems"
          :key="item.label"
          :href="item.href"
          class="text-sm font-medium text-slate-700 hover:text-gold-500 transition-colors"
        >
          {{ item.label }}
        </a>
      </nav>

      <!-- Mobile Toggle -->
      <button
        @click="isOpen = !isOpen"
        class="md:hidden text-navy-900"
        aria-label="Toggle menu"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            v-if="!isOpen"
            stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
          <path
            v-else
            stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isOpen" class="md:hidden bg-white border-t">
      <nav class="flex flex-col px-4 py-3">
        <a
          v-for="item in navItems"
          :key="item.label"
          :href="item.href"
          @click="isOpen = false"
          class="py-2 text-sm font-medium text-slate-700 hover:text-gold-500"
        >
          {{ item.label }}
        </a>
      </nav>
    </div>
  </header>
</template>
