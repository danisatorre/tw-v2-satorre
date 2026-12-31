<script setup>
import { computed, ref } from 'vue'
import BuscadorRecetas from './components/BuscadorRecetas.vue'
import FiltrosRecetas from './components/FiltrosRecetas.vue'
import TarjetaReceta from './components/TarjetaReceta.vue'
import recetas from './data/recetas.json'

const busqueda = ref('')
const categoria = ref('')
const dificultad = ref('')

const categorias = [...new Set(recetas.map((receta) => receta.categoria))]

function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function coincideTexto(receta) {
  const texto = normalizar(busqueda.value.trim())
  return (
    normalizar(receta.nombre).includes(texto) ||
    receta.ingredientes.some((ingrediente) => normalizar(ingrediente.nombre).includes(texto))
  )
}

const recetasFiltradas = computed(() =>
  recetas.filter(
    (receta) =>
      coincideTexto(receta) &&
      (categoria.value === '' || receta.categoria === categoria.value) &&
      (dificultad.value === '' || receta.dificultad === dificultad.value),
  ),
)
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
      <BuscadorRecetas v-model="busqueda" />
      <FiltrosRecetas
        v-model:categoria="categoria"
        v-model:dificultad="dificultad"
        :categorias="categorias"
      />

      <p v-if="recetasFiltradas.length === 0" class="py-16 text-center text-stone-600">
        No hay recetas que coincidan con la búsqueda.
      </p>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <TarjetaReceta v-for="receta in recetasFiltradas" :key="receta.id" :receta="receta" />
      </div>
    </main>
  </div>
</template>