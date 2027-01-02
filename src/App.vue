<script setup>
import { computed, ref, watch } from 'vue'
import BuscadorRecetas from './components/BuscadorRecetas.vue'
import DetalleReceta from './components/DetalleReceta.vue'
import FiltrosRecetas from './components/FiltrosRecetas.vue'
import ListaCompra from './components/ListaCompra.vue'
import ModalBase from './components/ModalBase.vue'
import TarjetaReceta from './components/TarjetaReceta.vue'
import recetas from './data/recetas.json'
import { cargarFavoritas, guardarFavoritas } from './utils/almacen.js'

const busqueda = ref('')
const categoria = ref('')
const dificultad = ref('')
const recetaAbierta = ref(null)
const modalAbierto = ref(false)
const soloFavoritas = ref(false)
const favoritas = ref(cargarFavoritas())
const verCompra = ref(false)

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
      (dificultad.value === '' || receta.dificultad === dificultad.value) &&
      (!soloFavoritas.value || favoritas.value.includes(receta.id)),
  ),
)

function abrirReceta(receta) {
  recetaAbierta.value = receta
  modalAbierto.value = true
}

function alternarFavorita(id) {
  favoritas.value = favoritas.value.includes(id)
    ? favoritas.value.filter((favorita) => favorita !== id)
    : [...favoritas.value, id]
}

watch(favoritas, guardarFavoritas)

const recetasFavoritas = computed(() => recetas.filter((r) => favoritas.value.includes(r.id)))
</script>

<template>
  <div class="min-h-screen bg-stone-50 text-stone-900">
    <header class="bg-emerald-800 text-white">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8">
        <div>
          <h1 class="text-3xl font-bold">Recetario</h1>
          <p class="mt-1 text-emerald-100">Recetas de casa para cada día.</p>
        </div>
        <button
          type="button"
          class="cursor-pointer rounded-lg bg-white px-4 py-2 font-medium text-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
          :disabled="favoritas.length === 0"
          @click="verCompra = true"
        >
          Lista de la compra
        </button>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 py-8">
      <BuscadorRecetas v-model="busqueda" />
      <FiltrosRecetas
        v-model:categoria="categoria"
        v-model:dificultad="dificultad"
        v-model:solo-favoritas="soloFavoritas"
        :categorias="categorias"
      />

      <p v-if="recetasFiltradas.length === 0" class="py-16 text-center text-stone-600">
        No hay recetas que coincidan con la búsqueda.
      </p>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <TarjetaReceta
          v-for="receta in recetasFiltradas"
          :key="receta.id"
          :receta="receta"
          :favorita="favoritas.includes(receta.id)"
          @abrir="abrirReceta(receta)"
          @favorita="alternarFavorita(receta.id)"
        />
      </div>
    </main>

    <ModalBase :abierto="modalAbierto" @cerrar="modalAbierto = false">
      <template #titulo>{{ recetaAbierta.nombre }}</template>
      <DetalleReceta :receta="recetaAbierta" />
    </ModalBase>

    <ModalBase :abierto="verCompra" @cerrar="verCompra = false">
      <template #titulo>Lista de la compra</template>
      <ListaCompra :recetas="recetasFavoritas" />
    </ModalBase>
  </div>
</template>