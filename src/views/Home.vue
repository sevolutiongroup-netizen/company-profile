<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabase'

const featuredProducts = ref([])
const latestArticles = ref([])
const loading = ref(true)

onMounted(async () => {
  loading.value = true
  const [prodRes, artRes] = await Promise.all([
    supabase.from('products').select('*').eq('is_active', true).order('created_at', { ascending: false }).limit(4),
    supabase.from('articles').select('*').eq('status', 'PUBLISHED').order('published_at', { ascending: false }).limit(3)
  ])
  featuredProducts.value = prodRes.data || []
  latestArticles.value = artRes.data || []
  loading.value = false
})

const formatDate = (date) => new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
  <div class="min-h-screen bg-white">
    <!-- Navbar -->
    <nav class="bg-white shadow-sm sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center space-x-3">
            <div class="h-10 w-10 bg-navy-900 rounded-lg flex items-center justify-center font-bold text-white">K</div>
            <span class="text-xl font-bold text-navy-900">Kingwie</span>
          </div>
          <div class="hidden md:flex space-x-8">
            <router-link to="/" class="text-slate-600 hover:text-navy-900 font-medium">Beranda</router-link>
            <router-link to="/produk" class="text-slate-600 hover:text-navy-900 font-medium">Produk</router-link>
            <router-link to="/berita" class="text-slate-600 hover:text-navy-900 font-medium">Berita</router-link>
            <router-link to="/kontak" class="text-slate-600 hover:text-navy-900 font-medium">Kontak</router-link>
          </div>
          <div class="flex items-center space-x-4">
            <router-link to="/admin/login" class="bg-navy-900 hover:bg-navy-800 text-white px-4 py-2 rounded-lg font-medium">Admin</router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white py-20 md:py-32">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-6xl font-bold mb-6">Solusi Percetakan & Kemasan Premium</h1>
        <p class="text-xl md:text-2xl text-gold-200 mb-8 max-w-3xl mx-auto">
          PT King Offset Prima menyediakan jasa percetakan berkualitas tinggi dan kemasan makanan food grade untuk kebutuhan bisnis Anda.
        </p>
        <div class="flex justify-center gap-4">
          <router-link to="/produk" class="bg-gold-500 hover:bg-gold-600 text-navy-900 px-8 py-3 rounded-lg font-bold text-lg transition">Lihat Katalog</router-link>
          <router-link to="/berita" class="border-2 border-gold-500 text-gold-300 hover:bg-gold-500 hover:text-navy-900 px-8 py-3 rounded-lg font-bold text-lg transition">Baca Artikel</router-link>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="py-16 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center mb-8">
          <h2 class="text-3xl font-bold text-navy-900">Produk Unggulan</h2>
          <router-link to="/produk" class="text-gold-600 hover:text-gold-800 font-medium">Lihat Semua →</router-link>
        </div>
        <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="i in 4" :key="i" class="bg-white rounded-xl shadow p-6 animate-pulse space-y-4">
            <div class="h-40 bg-slate-200 rounded"></div>
            <div class="h-6 bg-slate-200 rounded w-3/4"></div>
            <div class="h-4 bg-slate-200 rounded w-1/2"></div>
          </div>
        </div>
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <article v-for="p in featuredProducts" :key="p.id" class="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
            <div class="h-40 bg-slate-100 flex items-center justify-center">
              <img :src="p.primary_image_url" :alt="p.name" class="h-full w-auto object-contain p-4" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'"/>
              <div v-if="!p.primary_image_url" class="text-slate-400">Gambar Produk</div>
            </div>
            <div class="p-5">
              <h3 class="font-bold text-navy-900 mb-1">{{ p.name }}</h3>
              <p class="text-sm text-slate-600 mb-3">{{ p.short_description || 'Kemasan food grade premium' }}</p>
              <router-link :to="`/produk/${p.slug}`" class="text-gold-600 hover:text-gold-800 font-medium text-sm">Detail Produk →</router-link>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Latest Articles -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center mb-8">
          <h2 class="text-3xl font-bold text-navy-900">Artikel Terbaru</h2>
          <router-link to="/berita" class="text-gold-600 hover:text-gold-800 font-medium">Lihat Semua →</router-link>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article v-for="a in latestArticles" :key="a.id" class="bg-slate-50 rounded-xl overflow-hidden hover:shadow-lg transition">
            <div class="h-48 bg-slate-100 flex items-center justify-center">
              <img :src="a.thumbnail_url" :alt="a.title" class="h-full w-auto object-cover" onerror="this.style.display='none'"/>
            </div>
            <div class="p-5">
              <span class="text-xs bg-gold-100 text-gold-800 px-2 py-1 rounded">{{ a.article_categories?.name || 'Berita' }}</span>
              <h3 class="font-bold text-navy-900 mt-2 mb-2">{{ a.title }}</h3>
              <p class="text-sm text-slate-600 mb-3">{{ formatDate(a.published_at) }}</p>
              <router-link :to="`/berita/${a.slug}`" class="text-gold-600 hover:text-gold-800 font-medium text-sm">Baca Selengkapnya →</router-link>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-16 bg-navy-900 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold mb-4">Butuh Konsultasi Kemasan?</h2>
        <p class="text-gold-200 mb-8 max-w-2xl mx-auto">Tim kami siap membantu Anda menemukan solusi kemasan terbaik untuk bisnis kuliner Anda.</p>
        <router-link to="/kontak" class="inline-block bg-gold-500 hover:bg-gold-600 text-navy-900 px-8 py-3 rounded-lg font-bold text-lg">Hubungi Kami</router-link>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-navy-950 text-slate-400 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="flex items-center justify-center space-x-3 mb-4">
          <div class="h-10 w-10 bg-navy-900 rounded-lg flex items-center justify-center font-bold text-white">K</div>
          <span class="text-xl font-bold text-white">Kingwie</span>
        </div>
        <p>PT King Offset Prima - Solusi Percetakan & Kemasan Premium</p>
        <p class="mt-2">© 2024 Kingwie. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>