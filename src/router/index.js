import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from '@/lib/supabase'

// Public routes (website)
const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/Home.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/produk',
    name: 'products',
    component: () => import('@/views/Products.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/produk/:slug',
    name: 'productDetail',
    component: () => import('@/views/ProductDetail.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/berita',
    name: 'news',
    component: () => import('@/views/News.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/berita/:slug',
    name: 'newsDetail',
    component: () => import('@/views/NewsDetail.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/kontak',
    name: 'contact',
    component: () => import('@/views/Contact.vue'),
    meta: { requiresAuth: false }
  },
  // Admin routes (protected)
  {
    path: '/admin/login',
    name: 'adminLogin',
    component: () => import('@/admin/Login.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/dashboard',
    name: 'adminDashboard',
    component: () => import('@/admin/Dashboard.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/products',
    name: 'adminProducts',
    component: () => import('@/admin/ProductsManager.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/news',
    name: 'adminNews',
    component: () => import('@/admin/NewsManager.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/cross-sell',
    name: 'adminCrossSell',
    component: () => import('@/admin/CrossSellManager.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard untuk proteksi route
router.beforeEach(async (to, from, next) => {
  const { data: { session } } = await supabase.auth.getSession()

  // Jika route butuh auth dan belum login
  if (to.meta.requiresAuth && !session) {
    next('/admin/login')
    return
  }

  // Jika route PUBLIC dan sudah login, redirect ke dashboard
  if (!to.meta.requiresAuth && session) {
    next('/admin/dashboard')
    return
  }

  next()
})

export default router