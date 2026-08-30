<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '@/lib/supabase'

const router = useRouter()
const articles = ref([])
const categories = ref([])
const loading = ref(true)
const showForm = ref(false)
const editing = ref(null)
const formData = ref({
  title: '', slug: '', category_id: '', author_id: '', content: '', thumbnail_url: '', meta_title: '', meta_description: '', status: 'DRAFT'
})

onMounted(async () => {
  await loadData()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) router.push('/admin/login')
})

const loadData = async () => {
  loading.value = true
  const [artRes, catRes] = await Promise.all([
    supabase.from('articles').select('*, article_categories(name), users(full_name)').order('created_at', { ascending: false }),
    supabase.from('article_categories').select('*').order('name')
  ])
  articles.value = artRes.data || []
  categories.value = catRes.data || []
  loading.value = false
}

const openForm = (article = null) => {
  if (article) {
    editing.value = article
    formData.value = { ...article }
  } else {
    editing.value = null
    formData.value = { title: '', slug: '', category_id: categories.value[0]?.id || '', author_id: '', content: '', thumbnail_url: '', meta_title: '', meta_description: '', status: 'DRAFT' }
  }
  showForm.value = true
}

const save = async () => {
  if (!formData.value.slug) formData.value.slug = formData.value.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  if (editing.value) {
    await supabase.from('articles').update(formData.value).eq('id', editing.value.id)
  } else {
    await supabase.from('articles').insert([formData.value])
  }
  showForm.value = false
  await loadData()
}

const remove = async (id) => {
  if (confirm('Yakin ingin menghapus artikel ini?')) {
    await supabase.from('articles').delete().eq('id', id)
    await loadData()
  }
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
        <router-link to="/admin/news" class="border-b-2 border-gold-500 text-navy-900 py-4 px-1 text-sm font-medium">Berita</router-link>
        <router-link to="/admin/cross-sell" class="border-b-2 border-transparent text-slate-600 hover:text-navy-900 py-4 px-1 text-sm font-medium">Cross-Selling</router-link>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold text-navy-900">Manajemen Berita</h2>
        <button @click="openForm()" class="bg-gold-500 hover:bg-gold-600 text-white px-5 py-2 rounded-lg font-medium">+ Tambah Artikel</button>
      </div>

      <div v-if="loading" class="text-center py-8 text-slate-600">Memuat data...</div>

      <div v-else class="bg-white rounded-xl shadow overflow-hidden">
        <table class="min-w-full divide-y divide-slate-200">
          <thead class="bg-slate-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Judul</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Kategori</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Penulis</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">Aksi</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-slate-200">
            <tr v-for="a in articles" :key="a.id">
              <td class="px-6 py-4">
                <div class="font-medium text-navy-900">{{ a.title }}</div>
                <div class="text-xs text-slate-500">{{ a.created_at | dateFormat }}</div>
              </td>
              <td class="px-6 py-4 text-sm text-slate-700">{{ a.article_categories?.name || '-' }}</td>
              <td class="px-6 py-4 text-sm text-slate-700">{{ a.users?.full_name || '-' }}</td>
              <td class="px-6 py-4">
                <span :class="a.status === 'PUBLISHED' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-800'" class="px-2 py-1 text-xs rounded-full">
                  {{ a.status }}
                </span>
              </td>
              <td class="px-6 py-4 text-right text-sm">
                <button @click="openForm(a)" class="text-gold-600 hover:text-gold-800 mr-3">Edit</button>
                <button @click="remove(a.id)" class="text-red-600 hover:text-red-800">Hapus</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>

    <div v-if="showForm" class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-2xl max-w-2xl w-full max-h-screen overflow-y-auto p-8">
        <h3 class="text-xl font-bold text-navy-900 mb-6">{{ editing ? 'Edit' : 'Tambah' }} Artikel</h3>
        <form @submit.prevent="save" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Judul</label>
            <input v-model="formData.title" required class="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
              <select v-model="formData.category_id" class="w-full px-3 py-2 border border-slate-300 rounded-lg">
                <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Penulis ID</label>
              <input v-model="formData.author_id" type="number" class="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Slug</label>
            <input v-model="formData.slug" required class="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Isi Konten</label>
            <textarea v-model="formData.content" rows="5" class="w-full px-3 py-2 border border-slate-300 rounded-lg"></textarea>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Thumbnail URL</label>
              <input v-model="formData.thumbnail_url" class="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Meta Title</label>
              <input v-model="formData.meta_title" class="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Meta Description</label>
              <textarea v-model="formData.meta_description" rows="3" class="w-full px-3 py-2 border border-slate-300 rounded-lg"></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Status</label>
              <select v-model="formData.status" class="w-full px-3 py-2 border border-slate-300 rounded-lg">
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
          </div>
          <div class="flex items-center">
            <input v-model="formData.is_published" type="checkbox" id="published" class="mr-2" />
            <label for="published" class="text-sm text-slate-700">Publik</label>
          </div>
          <div class="flex justify-end gap-3 pt-4">
            <button type="button" @click="showForm = false" class="px-4 py-2 border border-slate-300 rounded-lg">Batal</button>
            <button type="submit" class="px-4 py-2 bg-gold-500 text-white rounded-lg hover:bg-gold-600">Simpan</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>