<script setup>
defineProps({
  receta: { type: Object, required: true },
})
defineEmits(['abrir'])
</script>

<template>
  <article class="flex flex-col overflow-hidden rounded-xl bg-white shadow">
    <img :src="receta.imagen" :alt="receta.nombre" class="aspect-[3/2] w-full object-cover" />
    <div class="flex flex-1 flex-col p-4">
      <p class="text-sm text-emerald-800">{{ receta.categoria }}</p>
      <h2 class="text-lg font-semibold">{{ receta.nombre }}</h2>
      <p class="mt-1 text-sm text-stone-600">
        {{ receta.tiempo }} min · Dificultad {{ receta.dificultad.toLowerCase() }}
      </p>
      <div class="mt-auto pt-4">
        <button
          type="button"
          class="w-full cursor-pointer rounded-lg bg-emerald-800 px-4 py-2 font-medium text-white hover:bg-emerald-900"
          :aria-label="`Ver receta: ${receta.nombre}`"
          @click="$emit('abrir')"
        >
          Ver receta
        </button>
      </div>
    </div>
  </article>
</template>