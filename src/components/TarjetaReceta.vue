<script setup>
defineProps({
  receta: { type: Object, required: true },
  favorita: { type: Boolean, default: false },
})
defineEmits(['abrir', 'favorita'])
</script>

<template>
  <article
    class="relative flex flex-col overflow-hidden rounded-xl bg-white shadow transition duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none"
  >
    <img :src="receta.imagen" :alt="receta.nombre" class="aspect-[3/2] w-full object-cover" />
    <button
      type="button"
      class="absolute right-3 top-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white text-xl shadow"
      :class="favorita ? 'text-red-600' : 'text-stone-500'"
      :aria-pressed="favorita"
      :aria-label="`Favorita: ${receta.nombre}`"
      @click="$emit('favorita')"
    >
      {{ favorita ? '♥' : '♡' }}
    </button>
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