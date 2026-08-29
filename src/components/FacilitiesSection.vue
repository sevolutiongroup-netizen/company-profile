<script setup>
const facilities = [
  {
    title: 'Mesin Cetak Modern',
    desc: 'Didukung oleh mesin cetak offset Heidelberg dan Roland terbaru untuk hasil presisi tinggi.',
  },
  {
    title: 'Prepress & Color Management',
    desc: 'Tim prepress profesional dengan sistem color management terstandarisasi.',
  },
  {
    title: 'Finishing Center',
    desc: 'Layanan finishing lengkap: laminasi, hot foil, emboss, spot UV, dan binding.',
  },
  {
    title: 'Quality Control',
    desc: 'Standar QC ketat di setiap tahap produksi untuk menjamin kepuasan klien.',
  },
]
</script>

<template>
  <section id="facilities" class="py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <p class="text-gold-500 font-semibold tracking-widest text-sm mb-2">FASILITAS KAMI</p>
        <h2 class="text-3xl md:text-4xl font-bold text-navy-900">Peralatan & Teknologi Terkini</h2>
        <div class="w-20 h-1 bg-gold-500 mx-auto mt-4"></div>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(item, i) in facilities"
          :key="i"
          class="bg-white p-6 rounded-lg shadow-sm hover:shadow-md hover:border-gold-500 border border-transparent transition-all"
        >
          <div class="w-12 h-12 bg-navy-900 rounded flex items-center justify-center mb-4">
            <span class="text-gold-500 font-heading font-bold text-xl">{{ i + 1 }}</span>
          </div>
          <h3 class="font-bold text-navy-900 mb-2">{{ item.title }}</h3>
          <p class="text-sm text-slate-600">{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
