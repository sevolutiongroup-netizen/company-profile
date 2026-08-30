<script setup>
import { ref, onMounted, watch } from 'vue'
import { supabase } from '@/lib/supabase'
import { useRoute, useRouter } from 'vue-router'
import { ref as vueRef } from 'vue'

const route = useRoute()
const router = useRouter()
const product = ref(null)
const recommendations = ref([])
const loading = ref(true)
const error = ref(null)

const whatsappNumber = '+6281234567890' // Ganti dengan nomor WhatsApp resmi perusahaan

onMounted(async () => {
  await loadProduct()
})

const loadProduct = async () => {
  loading.value = true
  error.value = null
  try {
    const { data: prod, error: prodError } = await supabase
      .from('products')
      .select('*, product_categories(name)')
      .eq('slug', route.params.slug)
      .single()

    if (prodError) throw prodError
    if (!prod) throw new Error('Produk tidak ditemukan')

    product.value = prod

    // Get recommendations for this product? Actually we need cross-selling from articles to products.
    // For product detail, we might want to show "Produk serupa" or "Lihat artikel terkait"
    // But based on PRD, cross-selling is article -> product recommendations.
    // We'll instead fetch articles that recommend this product via the pivot table.
    const { data: recData, error: recError } = await supabase
      .from('article_product_recommendations')
      .select('article_id, display_order, articles!inner(id, title, slug, thumbnail_url, article_categories(name))')
      .eq('product_id', prod.id)
      .order('display_order')

    if (!recError) {
      recommendations.value = recData.map(r => ({
        ...r.articles,
        category: r.articles.article_categories?.name || '',
        display_order: r.display_order
      }))
    }
  } catch (err) {
    error.value = err.message || 'Terjadi kesalahan'
  } finally {
    loading.value = false
  }
}

const formatPrice = () => {
  // Placeholder - if we had price field
  return 'Hubungi kami untuk harga'
}

const shareToWhatsApp = () => {
  const message = `Saya tertarik dengan produk ${product.value.name} dari Kingwie. Bisa kirim detail lebih lanjut?`
  const url = `https://wa.me/${whatsappNumber.replace(/\+/g, '')}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank')
}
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
            <a href="/produk" class="border-b-2 border-transparent text-slate-600 hover:border-navy-900 hover:text-navy-900 pb-1 transition">Produk</a>
            <a href="/berita" class="text-slate-600 hover:text-navy-900 font-medium">Berita</a>
            <a href="/kontak" class="text-slate-600 hover:text-navy-900 font-medium">Kontak</a>
          </div>
          <div class="flex items-center space-x-4">
            <a href="/admin/login" class="bg-navy-900 hover:bg-navy-800 text-white px-4 py-2 rounded-lg font-medium">Admin</a>
          </div>
        </div>
      </div>
    </nav>

    <!-- Breadcrumbs -->
    <div class="bg-slate-50 py-4">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-slate-600">
        <a href="/" class="hover:text-navy-900">Beranda</a> /
        <a href="/produk" class="hover:text-navy-900">Produk</a> /
        <span class="text-navy-900 font-medium">{{ product?.name || 'Produk' }}</span>
      </div>
    </div>

    <!-- Product Detail -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div v-if="loading" class="text-center py-12">
          <div class="animate-pulse rounded-lg h-96 bg-slate-200"></div>
        </div>

        <div v-else-if="error" class="text-center py-12 text-red-600">
          <p>{{ error }}</p>
          <a href="/produk" class="text-navy-900 hover:text-navy-800 font-medium mt-4 inline-block">Kembali ke Katalog</a>
        </div>

        <div v-else-if="product" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Image -->
          <div class="lg:row-span-2">
            <div class="aspect-w-16 aspect-h-9 bg-slate-200 rounded-lg overflow-hidden">
              <img 
                :src="product.primary_image_url" 
                :alt="product.name" 
                class="h-full w-full object-cover"
                onerror="this.src='/images/placeholder-product.jpg'"
              >
            </div>
          </div>

          <!-- Info -->
          <div class="space-y-6">
            <h1 class="text-4xl font-extrabold text-navy-900">{{ product.name }}</h1>
            <div class="flex items-center space-x-3 mb-2">
              <span class="bg-gold-100 text-gold-800 text-xs px-2 py-1 rounded">
                {{ product.product_categories?.name || 'Kemasan' }}
              </span>
              <span v-if="product.sku" class="text-slate-500">SKU: {{ product.sku }}</span>
            </div>
            <p class="text-lg text-slate-700 leading-relaxed mb-4">
              {{ product.short_description }}
            </p>

            <div class="space-y-4">
              <h2 class="text-xl font-semibold text-navy-800">Spesifikasi Produk</h2>
              <div v-if="product.specifications" class="bg-slate-50 rounded-lg p-4 space-y-2">
                <template v-for="(value, key) in product.specifications">
                  <div class="flex justify-between text-sm">
                    <span class="font-medium">{{ key }}</span>: <span class="text-slate-700">{{ value }}</span>
                  </div>
                </template>
              </div>
              <div v-else class="text-slate-500 text-sm">
                Spesifikasi detail akan segera diupdate.
              </div>
            </div>

            <div class="border-t border-slate-200 pt-6">
              <h2 class="text-xl font-semibold text-navy-800 mb-4">Informasi Pemesanan</h2>
              <div class="space-y-3">
                <div class="flex items-center">
                  <span class="text-slate-500">Minimum Order:</span>
                  <span class="font-medium text-navy-900 ml-2">{{ product.moq || '-' }} unit</span>
                </div>
                <div class="flex items-center">
                  <span class="text-slate-500">Status Ketersediaan:</span>
                  <span 
                    :class="product.is_active ? 'text-green-600' : 'text-red-600'"
                    class="font-medium ml-2"
                  >
                    {{ product.is_active ? 'Tersedia' : 'Habis' }}
                  </span>
                </div>
              </div>
            </div>

            <div class="mt-8">
              <button 
                @click="shareToWhatsApp"
                class="w-full bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M8 6h8m4 4v8m-4-4V6a4 4 0 00-4-4H4a4 4 0 00-4 4v8a4 4 0 004 4h4" />
                </svg>
                Hubungi via WhatsApp
              </button>
            </div>
          </div>

          <!-- Recommendations / Related Articles -->
          <div class="lg:col-span-2">
            <h2 class="text-xl font-semibold text-navy-800 mb-4">Artikel Terkait</h2>
            <div v-if="loading" class="h-96">
              <div class="animate-pulse rounded-lg bg-slate-200"></div>
            </div>
            <div v-else-if="recommendations.length === 0" class="text-center py-8 text-slate-500">
              Tidak ada artikel terkait untuk produk ini.
            </div>
            <div v-else class="grid grid-cols-1 gap-4">
              <article 
                v-for="rec in recommendations" 
                :key="rec.id" 
                class="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition"
              >
                <div class="h-40 bg-slate-100 flex items-center justify-center">
                  <img 
                    :src="rec.thumbnail_url" 
                    :alt="rec.title" 
                    class="h-full w-auto object-cover"
                    onerror="this.style.display='none'"
                  >
                </div>
                <div class="p-4">
                  <span class="text-xs bg-gold-100 text-gold-800 px-2 py-1 rounded">
                    {{ rec.category || 'Artikel' }}
                  </span>
                  <h3 class="font-bold text-navy-900 mt-2 mb-2 line-clamp-2">{{ rec.title }}</h3>
                  <p class="text-sm text-slate-600 mb-3 line-clamp-3">
                    {{ rec.short_description || 'Baca artikel ini untuk mengetahui lebih lanjut.' }}
                  </p>
                  <router-link 
                    :to="`/berita/${rec.slug}`" 
                    class="text-gold-600 hover:text-gold-800 font-medium text-sm"
                  >
                    Baca Artikel →
                  </router-link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 bg-navy-900 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold mb-4">Butuh Konsultasi Produk Ini?</h2>
        <p class="text-gold-200 mb-8 max-w-2xl mx-auto">
          Tim ahli kami siap membantu Anda memilih solusi kemasan yang tepat untuk produk Anda.
        </p>
        <button 
          @click="shareToWhatsApp"
          class="inline-block bg-gold-500 hover:bg-gold-600 text-navy-900 px-8 py-3 rounded-lg font-bold text-lg"
        >
          Mulai Konsultasi via WhatsApp
        </button>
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