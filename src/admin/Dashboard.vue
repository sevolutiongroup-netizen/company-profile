<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '@/lib/supabase'

const router = useRouter()
const stats = ref({ products: 0, articles: 0, categories: 0 })
const loading = ref(true)

onMounted(async () => {
  await loadStats()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    router.push('/admin/login')
  }
})

const loadStats = async () => {
  try {
    const [products, articles, categories] = await Promise.all([
      supabase.from('products').select('*', { count: 'exact', head: true }),
      supabase.from('articles').select('*', { count: 'exact', head: true }),
      supabase.from('product_categories').select('*', { count: 'exact', head: true })
    ])
    stats.value = {
      products: products.count || 0,
      articles: articles.count || 0,
      categories: categories.count || 0
    }
  } finally {
    loading.value = false
  }
}

const handleLogout = async () => {
  await supabase.auth.signOut()
  router.push('/admin/login')
}
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <header class="bg-navy-900 text-white shadow-lg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div class="flex items-center space-x-3">
          <div class="h-10 w-10 bg-gold-500 rounded-lg flex items-center justify-center font-bold">K</div>
          <h1 class="text-xl font-bold">Kingwie Admin</h1>
        </div>
        <button @click="handleLogout" class="bg-gold-500 hover:bg-gold-600 text-white px-4 py-2 rounded-lg font-medium transition">
          Logout
        </button>
      </div>
    </header>

    <nav class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex space-x-8 overflow-x-auto">
          <router-link to="/admin/dashboard" class="border-b-2 border-gold-500 text-navy-900 py-4 px-1 text-sm font-medium">Dashboard</router-link>
          <router-link to="/admin/products" class="border-b-2 border-transparent text-slate-600 hover:text-navy-900 py-4 px-1 text-sm font-medium">Produk</router-link>
          <router-link to="/admin/news" class="border-b-2 border-transparent text-slate-600 hover:text-navy-900 py-4 px-1 text-sm font-medium">Berita</router-link>
          <router-link to="/admin/cross-sell" class="border-b-2 border-transparent text-slate-600 hover:text-navy-900 py-4 px-1 text-sm font-medium">Cross-Selling</router-link>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 class="text-2xl font-bold text-navy-900 mb-6">Selamat Datang di Dashboard</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white rounded-xl shadow-md p-6 border-l-4 border-gold-500">
          <div class="text-sm font-medium text-slate-600">Total Produk</div>
          <div class="text-3xl font-bold text-navy-900 mt-2">{{ loading ? '...' : stats.products }}</div>
        </div>
        <div class="bg-white rounded-xl shadow-md p-6 border-l-4 border-navy-500">
          <div class="text-sm font-medium text-slate-600">Total Artikel</div>
          <div class="text-3xl font-bold text-navy-900 mt-2">{{ loading ? '...' : stats.articles }}</div>
        </div>
        <div class="bg-white rounded-xl shadow-md p-6 border-l-4 border-gold-500">
          <div class="text-sm font-medium text-slate-600">Kategori Produk</div>
          <div class="text-3xl font-bold text-navy-900 mt-2">{{ loading ? '...' : stats.categories }}</div>
        </div>
      </div>
    </main>
  </div>
</template>
