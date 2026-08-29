<template>
  <section id="products" class="py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <p class="text-gold-500 font-semibold tracking-widest text-sm mb-2">PRODUK UNGGULAN</p>
        <h2 class="text-3xl md:text-4xl font-bold">Cetakan Berkualitas untuk Setiap Kebutuhan</h2>
        <div class="w-20 h-1 bg-gold-500 mx-auto mt-4"></div>
      </div>

      <!-- Featured Banner -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden grid md:grid-cols-2">
        <!-- Image Placeholder -->
        <div class="aspect-square md:aspect-auto bg-gradient-to-br from-navy-100 to-navy-50 flex items-center justify-center p-12">
          <div class="text-center">
            <svg class="w-20 h-20 mx-auto text-navy-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <p class="text-sm text-navy-400">Placeholder: Cetakan Premium</p>
          </div>
        </div>

        <!-- Content -->
        <div class="p-8 md:p-12 flex flex-col justify-center">
          <div class="inline-block px-3 py-1 mb-3 text-xs font-semibold text-gold-600 bg-gold-50 rounded-full w-fit">
            BESTSELLER
          </div>
          <h3 class="text-2xl md:text-3xl font-bold text-navy-900 mb-4">
            Cetak Offset Premium untuk Kemasan & Brosur
          </h3>
          <p class="text-slate-600 mb-6">
            Kualitas cetak offset high-resolution dengan color matching presisi, finishing yang rapi, dan kapasitas produksi massal untuk kebutuhan korporat Anda.
          </p>

          <!-- Features -->
          <ul class="space-y-2 mb-8 text-sm text-slate-700">
            <li class="flex items-center gap-2">
              <span class="text-gold-500">✓</span> Resolusi tinggi hingga 2400 DPI
            </li>
            <li class="flex items-center gap-2">
              <span class="text-gold-500">✓</span> Color matching sesuai brand guidelines
            </li>
            <li class="flex items-center gap-2">
              <span class="text-gold-500">✓</span> Kapasitas produksi hingga 50.000 eksemplar
            </li>
          </ul>

          <a
            href="#contact"
            class="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 hover:bg-navy-800 text-white font-semibold rounded transition-colors w-fit"
          >
            Minta Penawaran
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
