<script setup>
import TarjetaReceta from './components/TarjetaReceta.vue'
import recetas from './data/recetas.json'
</script>

<template>
  <div class="min-h-screen bg-stone-50 text-stone-900">
    <header class="bg-emerald-800 text-white">
      <div class="mx-auto max-w-6xl px-4 py-8">
        <h1 class="text-3xl font-bold">Recetario</h1>
        <p class="mt-1 text-emerald-100">Recetas de casa para cada día.</p>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 py-8">
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <TarjetaReceta v-for="receta in recetas" :key="receta.id" :receta="receta" />
      </div>
    </main>
  </div>
</template>