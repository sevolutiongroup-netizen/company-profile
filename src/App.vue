<script setup>
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import FeaturedProduct from './components/FeaturedProduct.vue'
import AboutSection from './components/AboutSection.vue'
import FacilitiesSection from './components/FacilitiesSection.vue'
import ContactCTA from './components/ContactCTA.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <Navbar />
  <main>
    <HeroSection />
    <FeaturedProduct />
    <AboutSection />
    <FacilitiesSection />
    <ContactCTA />
  </main>
  <Footer />
</template>
