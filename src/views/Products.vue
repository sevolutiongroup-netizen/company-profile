<script setup>
import { ref, onMounted, computed } from 'vue'
import { supabase } from '@/lib/supabase'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const products = ref([])
const categories = ref([])
const loading = ref(true)
const selectedCategory = ref(null)
const searchQuery = ref('')

onMounted(async () => {
  await loadData()
})

const loadData = async () => {
  loading.value = true
  const [prodRes, catRes] = await Promise.all([
    supabase.from('products').select('*, product_categories(name)'),
    supabase.from('product_categories').select('*').order('name')
  ])
  products.value = prodRes.data || []
  categories.value = catRes.data || []
  loading.value = false
}

const filteredProducts = computed(() => {
  return products.value.filter(p => {
    const matchesCategory = !selectedCategory.value || p.category_id === selectedCategory.value.id
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         p.short_description.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchesCategory && matchesSearch && p.is_active
  })
})

const formatNumber = (num) => new Intl.NumberFormat('id-ID').format(num)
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
            <a href="/produk" class="border-b-2 border-navy-900 pb-1 text-navy-900 font-medium">Produk</a>
            <a href="/berita" class="text-slate-600 hover:text-navy-900 font-medium">Berita</a>
            <a href="/kontak" class="text-slate-600 hover:text-navy-900 font-medium">Kontak</a>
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
        <h1 class="text-4xl md:text-6xl font-bold mb-6">Katalog Produk Premium</h1>
        <p class="text-xl md:text-2xl text-gold-200 mb-8 max-w-3xl mx-auto">
          Jelajah koleksi kemasan dan percetakan kami yang dirancang untuk kebutuhan bisnis Anda.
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
                <option :value="null">Semua Kategori</option>
                <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
              </select>
            </div>
          </div>
          <div class="flex-1 min-w-0 md:w-64">
            <div class="relative">
              <input
                type="text"
                v-model="searchQuery"
                placeholder="Cari produk..."
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-6 flex justify-between items-start md:items-center">
          <h2 class="text-3xl font-bold text-navy-900">Produk Kami</h2>
          <span class="text-sm text-slate-600">{{ filteredProducts.length }} produk ditemukan</span>
        </div>
        
        <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="i in 9" :key="i" class="bg-white rounded-xl shadow p-6 animate-pulse space-y-4">
            <div class="h-40 bg-slate-200 rounded"></div>
          </div>
        </div>
        
        <div v-else-if="filteredProducts.length === 0" class="text-center py-12">
          <p class="text-slate-500">Tidak ada produk yang sesuai dengan filter pencarian.</p>
        </div>
        
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <article v-for="p in filteredProducts" :key="p.id" class="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden group">
            <div class="p-5">
              <h3 class="font-bold text-navy-900 mb-2 line-clamp-2">{{ p.name }}</h3>
              <p class="text-sm text-slate-600 mb-3 line-clamp-3">{{ p.short_description }}</p>
              <div class="mt-4 pt-4 border-t border-slate-200">
                <router-link :to="`/produk/${p.slug}`" class="w-full inline-block bg-gold-500 text-navy-900 py-2 px-4 rounded-lg font-medium text-center">
                  Lihat Detail
                </router-link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-navy-950 text-slate-400 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>© 2024 Kingwie. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>