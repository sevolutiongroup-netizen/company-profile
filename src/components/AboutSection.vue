<template>
  <section id="about" class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <!-- Image Placeholder -->
        <div class="relative">
          <div class="aspect-[4/3] bg-gradient-to-br from-navy-100 to-gold-50 border-2 border-dashed border-navy-200 rounded-lg flex items-center justify-center">
            <div class="text-center px-6">
              <svg class="w-16 h-16 mx-auto text-navy-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <p class="text-sm text-slate-500">Placeholder: Foto Kantor/Pabrik</p>
            </div>
          </div>
          <!-- Year badge -->
          <div class="absolute -bottom-6 -right-6 bg-gold-500 text-navy-950 rounded-full w-32 h-32 flex flex-col items-center justify-center font-bold shadow-xl">
            <div class="text-3xl">25+</div>
            <div class="text-xs uppercase tracking-wider">Tahun</div>
          </div>
        </div>

        <!-- Content -->
        <div>
          <p class="text-gold-500 font-semibold tracking-widest text-sm mb-2">TENTANG KAMI</p>
          <h2 class="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
            Mitra Cetak Terpercaya Sejak 1998
          </h2>
          <p class="text-slate-600 mb-6 leading-relaxed">
            <strong>PT King Offset Prima</strong> adalah perusahaan percetakan yang berdedikasi menyediakan solusi cetak berkualitas premium untuk berbagai industri. Berlokasi strategis di Jakarta, kami melayani klien korporat, UMKM, hingga instansi pemerintah di seluruh Indonesia.
          </p>
          <p class="text-slate-600 mb-8 leading-relaxed">
            Dengan pengalaman lebih dari dua dekade, kami menggabungkan teknologi cetak modern dengan craftsmanship yang teliti untuk menghasilkan produk yang memukau secara visual dan tahan lama.
          </p>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200">
            <div>
              <div class="text-3xl font-bold text-navy-900">500+</div>
              <div class="text-sm text-slate-500">Klien Puas</div>
            </div>
            <div>
              <div class="text-3xl font-bold text-navy-900">1M+</div>
              <div class="text-sm text-slate-500">Cetakan/Bulan</div>
            </div>
            <div>
              <div class="text-3xl font-bold text-navy-900">25+</div>
              <div class="text-sm text-slate-500">Tahun Pengalaman</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
