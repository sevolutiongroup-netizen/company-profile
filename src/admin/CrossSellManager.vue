<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '@/lib/supabase'

const router = useRouter()
const articles = ref([])
const products = ref([])
const recommendations = ref([])
const loading = ref(true)
const selectedArticle = ref(null)
const selectedProducts = ref([])

onMounted(async () => {
  await loadData()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) router.push('/admin/login')
})

const loadData = async () => {
  loading.value = true
  const [artRes, prodRes, recRes] = await Promise.all([
    supabase.from('articles').select('id, title, slug, status').eq('status', 'PUBLISHED').order('title'),
    supabase.from('products').select('id, name, sku').eq('is_active', true).order('name'),
    supabase.from('article_product_recommendations').select('*')
  ])
  articles.value = artRes.data || []
  products.value = prodRes.data || []
  recommendations.value = recRes.data || []
  loading.value = false
}

const selectArticle = async (article) => {
  selectedArticle.value = article
  const recs = recommendations.value.filter(r => r.article_id === article.id)
  selectedProducts.value = recs.map(r => ({ product_id: r.product_id, display_order: r.display_order }))
}

const save = async () => {
  if (!selectedArticle.value) return
  await supabase.from('article_product_recommendations').delete().eq('article_id', selectedArticle.value.id)
  if (selectedProducts.value.length > 0) {
    const inserts = selectedProducts.value.map(sp => ({
      article_id: selectedArticle.value.id,
      product_id: sp.product_id,
      display_order: sp.display_order
    }))
    await supabase.from('article_product_recommendations').insert(inserts)
  }
  alert('Rekomendasi berhasil disimpan!')
  await loadData()
}

const addProduct = () => {
  selectedProducts.value.push({ product_id: products.value[0]?.id || '', display_order: selectedProducts.value.length + 1 })
}

const removeProduct = (index) => {
  selectedProducts.value.splice(index, 1)
}

const logout = async () => { await supabase.auth.signOut(); router.push('/admin/login') }
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <header class="bg-navy-900 text-white shadow-lg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div class="flex items-center space-x-3">
          <div class="h-10 w-10 bg-gold-500 rounded-lg flex items-center justify-center font-bold">K</div>
          <h1 class="text-xl font-bold">Kingwie Admin</h1>
        </div>
        <button @click="logout" class="bg-gold-500 hover:bg-gold-600 text-white px-4 py-2 rounded-lg font-medium">Logout</button>
      </div>
    </header>

    <nav class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-8 overflow-x-auto">
        <router-link to="/admin/dashboard" class="border-b-2 border-transparent text-slate-600 hover:text-navy-900 py-4 px-1 text-sm font-medium">Dashboard</router-link>
        <router-link to="/admin/products" class="border-b-2 border-transparent text-slate-600 hover:text-navy-900 py-4 px-1 text-sm font-medium">Produk</router-link>
        <router-link to="/admin/news" class="border-b-2 border-transparent text-slate-600 hover:text-navy-900 py-4 px-1 text-sm font-medium">Berita</router-link>
        <router-link to="/admin/cross-sell" class="border-b-2 border-gold-500 text-navy-900 py-4 px-1 text-sm font-medium">Cross-Selling</router-link>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 class="text-2xl font-bold text-navy-900 mb-6">Manajemen Cross-Selling</h2>
      <p class="text-slate-600 mb-6">Pilih produk yang akan direkomendasikan di akhir setiap artikel.</p>

      <div v-if="loading" class="text-center py-8 text-slate-600">Memuat data...</div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-1 bg-white rounded-xl shadow p-6">
          <h3 class="font-bold text-navy-900 mb-4">Pilih Artikel</h3>
          <div class="space-y-2 max-h-96 overflow-y-auto">
            <button v-for="a in articles" :key="a.id" @click="selectArticle(a)" :class="selectedArticle?.id === a.id ? 'bg-gold-50 border-gold-500' : 'bg-slate-50 border-slate-200'" class="w-full text-left p-3 border rounded-lg hover:bg-slate-100 transition">
              <div class="font-medium text-sm text-navy-900">{{ a.title }}</div>
              <div class="text-xs text-slate-500">/{{ a.slug }}</div>
            </button>
          </div>
        </div>

        <div class="lg:col-span-2 bg-white rounded-xl shadow p-6">
          <h3 v-if="selectedArticle" class="font-bold text-navy-900 mb-4">Rekomendasi untuk: {{ selectedArticle.title }}</h3>
          <h3 v-else class="font-bold text-slate-500 mb-4">Pilih artikel terlebih dahulu</h3>

          <div v-if="selectedArticle">
            <div v-for="(sp, i) in selectedProducts" :key="i" class="flex gap-3 mb-3 p-3 bg-slate-50 rounded-lg">
              <select v-model="sp.product_id" class="flex-1 px-3 py-2 border border-slate-300 rounded-lg">
                <option v-for="p in products" :key="p.id" :value="p.id">{{ p.name }} ({{ p.sku }})</option>
              </select>
              <input v-model.number="sp.display_order" type="number" placeholder="Urutan" class="w-20 px-3 py-2 border border-slate-300 rounded-lg" />
              <button @click="removeProduct(i)" class="px-3 py-2 bg-red-500 text-white rounded-lg">×</button>
            </div>
            <button @click="addProduct" class="w-full py-2 border-2 border-dashed border-slate-300 rounded-lg text-slate-600 hover:border-gold-500 hover:text-gold-600 mb-4">+ Tambah Produk</button>
            <button @click="save" class="w-full bg-navy-900 text-white py-3 rounded-lg font-semibold hover:bg-navy-800">Simpan Rekomendasi</button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
