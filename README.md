# Kingwie · Profil perusahaan percetakan

Pengunjung dapat menjelajahi produk cetak, membaca artikel terkait, lalu menghubungi tim lewat WhatsApp.

## Fitur utama

- Cari produk dan artikel berdasarkan kata kunci atau kategori.
- Lihat spesifikasi produk dan bagikan detailnya melalui WhatsApp.
- Kelola produk, berita, dan rekomendasi produk per artikel dari panel admin.

## Teknologi

Vue 3, Vue Router, Vite, Tailwind CSS, Lucide dan Supabase.

## Menjalankan secara lokal

1. Siapkan Node.js 22.12+ dan npm. Jalankan `npm ci` di root proyek.
2. Gunakan proyek Supabase khusus pengembangan. Aplikasi membaca `products`, `product_categories`, `articles`, `article_categories`, dan `article_product_recommendations`. Skema tidak disertakan; sesuaikan kolom dengan kueri di `src/views` dan `src/admin`.
3. Salin `.env.example` ke `.env.local`. Isi kedua variabel dengan URL dan kunci anonim proyek pengembangan. Jangan gunakan kunci `service_role` di browser. Terapkan kebijakan RLS dan siapkan akun Supabase Auth untuk menguji admin.
4. Jalankan `npm run dev` dan buka alamat yang dicetak Vite.

Untuk meninjau hasil produksi secara lokal, jalankan `npm run build` lalu `npm run preview`.
