<script setup>
defineProps({
  receta: { type: Object, required: true },
})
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
    </div>
  </article>
</template>