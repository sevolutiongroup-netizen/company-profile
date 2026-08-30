<script setup>
import { ref } from 'vue'

const formData = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const submitForm = () => {
  const whatsappMessage = `Nama: ${formData.value.name}%0AEmail: ${formData.value.email}%0ASubjek: ${formData.value.subject}%0APesan: ${formData.value.message}`
  const whatsappUrl = `https://wa.me/6281234567890?text=${whatsappMessage}`
  window.open(whatsappUrl, '_blank')
}
</script>

<template>
  <div class="min-h-screen bg-white">
    <!-- Navbar -->
    <nav class="bg-white shadow-sm sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div class="flex items-center space-x-3">
          <div class="h-10 w-10 bg-navy-900 rounded-lg flex items-center justify-center font-bold text-white">K</div>
          <span class="text-xl font-bold text-navy-900">Kingwie</span>
        </div>
        <div class="hidden md:flex space-x-8">
          <a href="/" class="text-slate-600 hover:text-navy-900 font-medium">Beranda</a>
          <a href="/produk" class="text-slate-600 hover:text-navy-900 font-medium">Produk</a>
          <a href="/berita" class="text-slate-600 hover:text-navy-900 font-medium">Berita</a>
          <a href="/kontak" class="border-b-2 border-navy-900 pb-1 text-navy-900 font-medium">Kontak</a>
        </div>
        <div class="flex items-center space-x-4">
          <a href="/admin/login" class="bg-navy-900 hover:bg-navy-800 text-white px-4 py-2 rounded-lg font-medium">Admin</a>
        </div>
      </div>
    </nav>

    <section class="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-6xl font-bold mb-6">Hubungi Kami</h1>
        <p class="text-xl text-gold-200 mb-8 max-w-2xl mx-auto">
          Punya pertanyaan tentang produk kami? Tim Kingwie siap melayani Anda.
        </p>
      </div>
    </section>

    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 class="text-3xl font-bold text-navy-900 mb-6">Informasi Kontak</h2>
          <div class="space-y-6">
            <div class="flex items-start space-x-4">
              <div class="h-12 w-12 bg-gold-100 rounded-full flex items-center justify-center text-gold-600 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div>
                <h3 class="text-lg font-bold text-navy-900">WhatsApp</h3>
                <p class="text-slate-600">+62 812 3456 7890</p>
              </div>
            </div>
            <div class="flex items-start space-x-4">
              <div class="h-12 w-12 bg-gold-100 rounded-full flex items-center justify-center text-gold-600 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div>
                <h3 class="text-lg font-bold text-navy-900">Email</h3>
                <p class="text-slate-600">sales@kingwie.co.id</p>
              </div>
            </div>
            <div class="flex items-start space-x-4">
              <div class="h-12 w-12 bg-gold-100 rounded-full flex items-center justify-center text-gold-600 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div>
                <h3 class="text-lg font-bold text-navy-900">Alamat</h3>
                <p class="text-slate-600">Jakarta, Indonesia</p>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-slate-50 p-8 rounded-2xl shadow-sm">
          <h2 class="text-2xl font-bold text-navy-900 mb-6">Kirim Pesan</h2>
          <form @submit.prevent="submitForm" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
              <input v-model="formData.name" type="text" required class="w-full px-4 py-2 border border-slate-300 rounded-lg">
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input v-model="formData.email" type="email" required class="w-full px-4 py-2 border border-slate-300 rounded-lg">
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Subjek</label>
              <input v-model="formData.subject" type="text" required class="w-full px-4 py-2 border border-slate-300 rounded-lg">
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Pesan</label>
              <textarea v-model="formData.message" rows="4" required class="w-full px-4 py-2 border border-slate-300 rounded-lg"></textarea>
            </div>
            <button type="submit" class="w-full bg-navy-900 text-white py-3 rounded-lg font-bold hover:bg-navy-800 transition">
              Kirim via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>

    <footer class="bg-navy-950 text-slate-400 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="flex items-center justify-center space-x-3 mb-4">
          <div class="h-10 w-10 bg-navy-900 rounded-lg flex items-center justify-center font-bold text-white">K</div>
          <span class="text-xl font-bold text-white">Kingwie</span>
        </div>
        <p>© 2024 Kingwie. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>