<script setup>
const categoria = defineModel('categoria', { type: String })
const dificultad = defineModel('dificultad', { type: String })
const soloFavoritas = defineModel('soloFavoritas', { type: Boolean })

defineProps({
  categorias: { type: Array, required: true },
})

const DIFICULTADES = ['Fácil', 'Media', 'Difícil']

function claseChip(activo) {
  return activo
    ? 'border-emerald-800 bg-emerald-800 text-white'
    : 'border-stone-400 bg-white hover:border-emerald-800'
}
</script>

<template>
  <div class="mb-8 flex flex-wrap items-center gap-x-6 gap-y-4">
    <div class="flex flex-wrap gap-2" role="group" aria-label="Categoría">
      <button
        type="button"
        class="cursor-pointer rounded-full border px-4 py-1.5 text-sm"
        :class="claseChip(categoria === '')"
        :aria-pressed="categoria === ''"
        @click="categoria = ''"
      >
        Todas
      </button>
      <button
        v-for="c in categorias"
        :key="c"
        type="button"
        class="cursor-pointer rounded-full border px-4 py-1.5 text-sm"
        :class="claseChip(categoria === c)"
        :aria-pressed="categoria === c"
        @click="categoria = c"
      >
        {{ c }}
      </button>
    </div>

    <label class="flex items-center gap-2 text-sm">
      Dificultad
      <select v-model="dificultad" class="rounded-lg border border-stone-400 bg-white px-3 py-1.5">
        <option value="">Todas</option>
        <option v-for="d in DIFICULTADES" :key="d">{{ d }}</option>
      </select>
    </label>

    <label class="flex cursor-pointer items-center gap-2 text-sm">
      <input v-model="soloFavoritas" type="checkbox" class="size-4 accent-emerald-800" />
      Solo favoritas
    </label>
  </div>
</template>