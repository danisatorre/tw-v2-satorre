<script setup>
import { computed } from 'vue'
import { formatearCantidad } from '../utils/cantidades.js'

const props = defineProps({
  recetas: { type: Array, required: true },
})

const lista = computed(() => {
  const acumulado = new Map()
  for (const receta of props.recetas) {
    for (const { nombre, cantidad, unidad } of receta.ingredientes) {
      const clave = `${nombre}|${unidad}`
      const previo = acumulado.get(clave)
      if (!previo) acumulado.set(clave, { clave, nombre, cantidad, unidad })
      else if (cantidad !== null) previo.cantidad += cantidad
    }
  }
  return [...acumulado.values()].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
})
</script>

<template>
  <p class="mb-4 text-stone-600">
    Ingredientes para: {{ recetas.map((receta) => receta.nombre).join(', ') }}.
  </p>
  <ul class="divide-y divide-stone-200">
    <li v-for="i in lista" :key="i.clave" class="py-2">
      <label class="flex cursor-pointer items-center gap-3">
        <input type="checkbox" class="peer size-4 accent-emerald-800" />
        <span class="flex-1 peer-checked:text-stone-500 peer-checked:line-through">{{ i.nombre }}</span>
        <span class="text-stone-600">{{ formatearCantidad(i.cantidad, i.unidad) }}</span>
      </label>
    </li>
  </ul>
</template>