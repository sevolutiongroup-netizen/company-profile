<template>
  <section id="home" class="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
    <!-- Decorative gold accent -->
    <div class="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl"></div>
    <div class="absolute bottom-0 left-0 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl"></div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
      <!-- Text Content -->
      <div>
        <div class="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-widest text-gold-500 border border-gold-500/30 rounded-full">
          SINCE 1998 • JAKARTA
        </div>
        <h1 class="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          Solusi Percetakan <span class="text-gold-500">Premium</span> untuk Bisnis Anda
        </h1>
        <p class="text-slate-300 text-lg mb-8 max-w-lg">
          Lebih dari dua dekade menghasilkan cetakan berkualitas tinggi dengan presisi, konsistensi, dan layanan yang dapat diandalkan.
        </p>
        <div class="flex flex-wrap gap-4">
          <a
            href="#products"
            class="px-6 py-3 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold rounded transition-colors"
          >
            Lihat Produk Kami
          </a>
          <a
            href="#contact"
            class="px-6 py-3 border border-white/30 hover:border-gold-500 hover:text-gold-500 rounded font-semibold transition-colors"
          >
            Hubungi Kami
          </a>
        </div>
      </div>

      <!-- Image Placeholder -->
      <div class="relative">
        <div class="aspect-[4/3] bg-navy-700/50 border-2 border-dashed border-gold-500/30 rounded-lg flex items-center justify-center">
          <div class="text-center px-6">
            <svg class="w-16 h-16 mx-auto text-gold-500/50 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p class="text-sm text-slate-400">Placeholder Foto Produk Unggulan</p>
          </div>
        </div>
        <!-- Decorative frame -->
        <div class="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold-500/20 rounded-lg -z-10"></div>
      </div>
    </div>
  </section>
</template>
