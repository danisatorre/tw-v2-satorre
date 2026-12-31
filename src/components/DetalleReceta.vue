<script setup>
import { ref } from 'vue'
import { formatearCantidad } from '../utils/cantidades.js'

const props = defineProps({
  receta: { type: Object, required: true },
})

const raciones = ref(props.receta.raciones)

function cantidadAjustada(ingrediente) {
  if (ingrediente.cantidad === null) return null
  return (ingrediente.cantidad / props.receta.raciones) * raciones.value
}
</script>

<template>
  <img :src="receta.imagen" :alt="receta.nombre" class="mb-4 aspect-[5/2] w-full rounded-lg object-cover" />
  <div class="flex flex-wrap items-center justify-between gap-3">
    <p class="text-stone-600">
      {{ receta.tiempo }} min · Dificultad {{ receta.dificultad.toLowerCase() }}
    </p>
    <div class="flex items-center gap-3">
      <button
        type="button"
        aria-label="Quitar una ración"
        class="size-9 cursor-pointer rounded-full border border-stone-400 disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="raciones === 1"
        @click="raciones--"
      >
        −
      </button>
      <span aria-live="polite">{{ raciones }} {{ raciones === 1 ? 'ración' : 'raciones' }}</span>
      <button
        type="button"
        aria-label="Añadir una ración"
        class="size-9 cursor-pointer rounded-full border border-stone-400 disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="raciones === 20"
        @click="raciones++"
      >
        +
      </button>
    </div>
  </div>

  <h3 class="mb-2 mt-6 font-semibold">Ingredientes</h3>
  <ul class="divide-y divide-stone-200">
    <li v-for="i in receta.ingredientes" :key="i.nombre" class="flex justify-between gap-4 py-1.5">
      <span>{{ i.nombre }}</span>
      <span class="shrink-0 text-stone-600">{{ formatearCantidad(cantidadAjustada(i), i.unidad) }}</span>
    </li>
  </ul>

  <h3 class="mb-2 mt-6 font-semibold">Preparación</h3>
  <ol class="list-decimal space-y-2 pl-5">
    <li v-for="paso in receta.pasos" :key="paso">{{ paso }}</li>
  </ol>
</template>