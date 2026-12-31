<script setup>
import { formatearCantidad } from '../utils/cantidades.js'

defineProps({
  receta: { type: Object, required: true },
})
</script>

<template>
  <img :src="receta.imagen" :alt="receta.nombre" class="mb-4 aspect-[5/2] w-full rounded-lg object-cover" />
  <p class="text-stone-600">
    {{ receta.tiempo }} min · Dificultad {{ receta.dificultad.toLowerCase() }} · {{ receta.raciones }} raciones
  </p>

  <h3 class="mb-2 mt-6 font-semibold">Ingredientes</h3>
  <ul class="divide-y divide-stone-200">
    <li v-for="i in receta.ingredientes" :key="i.nombre" class="flex justify-between gap-4 py-1.5">
      <span>{{ i.nombre }}</span>
      <span class="shrink-0 text-stone-600">{{ formatearCantidad(i.cantidad, i.unidad) }}</span>
    </li>
  </ul>

  <h3 class="mb-2 mt-6 font-semibold">Preparación</h3>
  <ol class="list-decimal space-y-2 pl-5">
    <li v-for="paso in receta.pasos" :key="paso">{{ paso }}</li>
  </ol>
</template>