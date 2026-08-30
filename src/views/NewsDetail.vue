<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { supabase } from '@/lib/supabase'

const route = useRoute()
const router = useRouter()
const article = ref(null)
const loading = ref(true)
const error = ref(null)
const recommendations = ref([])

onMounted(async () => {
  await loadArticle()
})

const loadArticle = async () => {
  loading.value = true
  error.value = null
  try {
    const { data, error: err } = await supabase
      .from('articles')
      .select('*, article_categories(name)')
      .eq('slug', route.params.slug)
      .single()

    if (err) throw err
    article.value = data

    // Load recommendations
    const { data: recData } = await supabase
      .from('article_product_recommendations')
      .select('*, products(*)')
      .eq('article_id', data.id)
      .order('display_order')
    
    recommendations.value = recData?.map(r => r.products) || []
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

const formatDate = (date) => new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
  <div class="min-h-screen bg-white">
    <nav class="bg-white shadow-sm sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div class="flex items-center space-x-3">
          <div class="h-10 w-10 bg-navy-900 rounded-lg flex items-center justify-center font-bold text-white">K</div>
          <span class="text-xl font-bold text-navy-900">Kingwie</span>
        </div>
        <div class="hidden md:flex space-x-8">
          <a href="/" class="text-slate-600">Beranda</a>
          <a href="/produk" class="text-slate-600">Produk</a>
          <a href="/berita" class="text-navy-900 font-bold border-b-2 border-navy-900">Berita</a>
          <a href="/kontak" class="text-slate-600">Kontak</a>
        </div>
      </div>
    </nav>

    <div v-if="loading" class="max-w-3xl mx-auto py-20 text-center">Memuat artikel...</div>
    <div v-else-if="error" class="max-w-3xl mx-auto py-20 text-center text-red-600">{{ error }}</div>
    <article v-else-if="article" class="max-w-3xl mx-auto py-12 px-4">
      <header class="mb-8">
        <span class="text-gold-600 font-bold uppercase tracking-wider text-sm">{{ article.article_categories?.name }}</span>
        <h1 class="text-4xl font-bold text-navy-900 mt-2 mb-4">{{ article.title }}</h1>
        <div class="text-slate-500 text-sm">{{ formatDate(article.published_at || article.created_at) }}</div>
      </header>
      
      <div class="prose prose-lg max-w-none text-slate-800 mb-12" v-html="article.content"></div>

      <!-- Cross-selling Recommendations -->
      <section v-if="recommendations.length > 0" class="border-t border-slate-200 pt-12">
        <h2 class="text-2xl font-bold text-navy-900 mb-6">Produk yang Direkomendasikan</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div v-for="p in recommendations" :key="p.id" class="bg-slate-50 p-6 rounded-xl border border-slate-100 flex flex-col justify-between">
            <div>
              <h3 class="font-bold text-navy-900 mb-2">{{ p.name }}</h3>
              <p class="text-sm text-slate-600 mb-4">{{ p.short_description }}</p>
            </div>
            <router-link :to="`/produk/${p.slug}`" class="inline-block bg-gold-500 text-navy-900 py-2 px-4 rounded-lg font-medium text-center">
              Lihat Produk
            </router-link>
          </div>
        </div>
      </section>
    </article>

    <footer class="bg-navy-950 text-slate-400 py-12 text-center mt-20">
      <p>© 2024 Kingwie. All rights reserved.</p>
    </footer>
  </div>
</template>