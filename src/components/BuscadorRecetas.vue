<script setup>
const busqueda = defineModel({ type: String, required: true })
</script>

<template>
  <div class="mb-6">
    <label for="busqueda" class="mb-1 block font-medium">Buscar por nombre o ingrediente</label>
    <input
      id="busqueda"
      v-model="busqueda"
      type="search"
      placeholder="Ej.: limón"
      class="w-full rounded-lg border border-stone-400 bg-white px-4 py-2 focus:border-emerald-700 focus:outline-2 focus:outline-emerald-700"
    />
  </div>
</template>