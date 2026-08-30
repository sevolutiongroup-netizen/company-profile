<script setup>
import { ref, onMounted, computed } from 'vue'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'vue-router'

const router = useRouter()
const articles = ref([])
const categories = ref([])
const loading = ref(true)
const selectedCategory = ref(null)
const searchQuery = ref('')

onMounted(async () => {
  await loadData()
})

const loadData = async () => {
  loading.value = true
  const [artRes, catRes] = await Promise.all([
    supabase.from('articles').select('*'),
    supabase.from('article_categories').select('*').order('name')
  ])
  articles.value = artRes.data || []
  categories.value = catRes.data || []
  loading.value = false
}

const filteredArticles = computed(() => {
  return articles.value.filter(a => {
    const matchesCategory = !selectedCategory.value || a.category_id === selectedCategory.value.id
    const matchesSearch = a.title.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesStatus = a.status === 'PUBLISHED'
    return matchesCategory && matchesSearch && matchesStatus
  })
})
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
            <a href="/" class="text-slate-600 hover:text-navy-900 font-medium">Beranda</a>
            <a href="/produk" class="text-slate-600 hover:text-navy-900 font-medium">Produk</a>
            <a href="/berita" class="border-b-2 border-navy-900 pb-1 text-navy-900 font-medium">Berita</a>
            <a href="#kontak" class="text-slate-600 hover:text-navy-900 font-medium">Kontak</a>
          </div>
          <div class="flex items-center space-x-4">
            <a href="/admin/login" class="bg-navy-900 hover:bg-navy-800 text-white px-4 py-2 rounded-lg font-medium">Admin</a>
          </div>
        </div>
      </div>
    </nav>

    <!-- Header -->
    <section class="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white py-20 md:py-32">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-6xl font-bold mb-6">Portal Berita</h1>
        <p class="text-xl md:text-2xl text-gold-200 mb-8 max-w-3xl mx-auto">
          Artikel dan tips seputar kemasan premium dan solusi percetakan terbaru dari Kingwie.
        </p>
      </div>
    </section>

    <!-- Filter & Search -->
    <section class="bg-slate-50 py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <div class="flex-1 min-w-0">
            <div class="flex items-center space-x-3">
              <label for="category" class="text-sm font-medium text-slate-700">Kategori:</label>
              <select id="category" v-model="selectedCategory" class="px-3 py-2 border border-slate-300 rounded-lg">
                <option value="">Semua Kategori</option>
                <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
              </select>
            </div>
          </div>
          <div class="flex-1 min-w-0 md:w-64">
            <div class="relative">
              <input
                type="text"
                v-model="searchQuery"
                placeholder="Cari artikel..."
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
              >
              <svg xmlns="http://www.w3.org/2000/svg" class="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Articles Grid -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-6 flex justify-between items-start md:items-center">
          <h2 class="text-3xl font-bold text-navy-900">Artikel Terbaru</h2>
          <span class="text-sm text-slate-600">{{ filteredArticles.length }} artikel ditemukan</span>
        </div>
        
        <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="i in 6" :key="i" class="bg-white rounded-xl shadow p-6 animate-pulse space-y-4">
            <div class="h-48 bg-slate-200 rounded"></div>
            <div class="h-6 bg-slate-200 rounded w-3/4"></div>
            <div class="h-4 bg-slate-200 rounded w-1/2"></div>
          </div>
        </div>
        
        <div v-else-if="filteredArticles.length === 0" class="text-center py-12">
          <p class="text-slate-500">Tidak ada artikel yang sesuai dengan filter pencarian.</p>
        </div>
        
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article v-for="a in filteredArticles" :key="a.id" class="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden group">
            <div class="relative">
              <div class="h-48 bg-slate-100 flex items-center justify-center overflow-hidden">
                <img 
                  :src="a.thumbnail_url" 
                  :alt="a.title" 
                  class="h-full w-auto object-cover p-4" 
                  onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'"
                >
                <div v-if="!a.thumbnail_url" class="flex items-center justify-center text-slate-400">
                  Gambar Tidak Tersedia
                </div>
              </div>
              <span class="absolute top-3 left-3 bg-navy-900 text-gold-200 text-xs px-2 py-1 rounded">
                {{ a.article_categories?.name || 'Artikel' }}
              </span>
            </div>
            <div class="p-5">
              <h3 class="font-bold text-navy-900 mb-2 line-clamp-2">{{ a.title }}</h3>
              <p class="text-sm text-slate-600 mb-3 line-clamp-3">{{ a.meta_description || a.content.substring(0, 120) + '...' }}</p>
              <router-link 
                :to="`/berita/${a.slug}`" 
                class="inline-block bg-gold-500 text-navy-900 py-2 px-4 rounded-lg font-medium hover:bg-gold-600 transition"
              >
                Baca Selengkapnya
              </router-link>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-16 bg-navy-900 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold mb-4">Butuh Info Lebih Lanjut?</h2>
        <p class="text-gold-200 mb-8 max-w-2xl mx-auto">Baca artikel kami untuk wawasan terbaru tentang kemasan premium dan solusi percetakan.</p>
        <a href="#" class="inline-block bg-gold-500 hover:bg-gold-600 text-navy-900 px-8 py-3 rounded-lg font-bold text-lg">Lihat Semua Artikel</a>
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