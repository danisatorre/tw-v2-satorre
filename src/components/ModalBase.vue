<script setup>
import { nextTick, onUnmounted, ref, useId, watch } from 'vue'

const props = defineProps({
  abierto: { type: Boolean, required: true },
})
const emit = defineEmits(['cerrar'])

const idTitulo = useId()
const botonCerrar = ref(null)
let elementoPrevio = null

function alPulsarTecla(evento) {
  if (evento.key === 'Escape') emit('cerrar')
}

watch(
  () => props.abierto,
  async (abierto) => {
    document.body.style.overflow = abierto ? 'hidden' : ''
    if (abierto) {
      elementoPrevio = document.activeElement
      document.addEventListener('keydown', alPulsarTecla)
      await nextTick()
      botonCerrar.value?.focus()
    } else {
      document.removeEventListener('keydown', alPulsarTecla)
      elementoPrevio?.focus()
    }
  },
)

onUnmounted(() => {
  document.removeEventListener('keydown', alPulsarTecla)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-150"
      leave-to-class="opacity-0"
    >
      <div
        v-if="abierto"
        class="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"
        @click.self="emit('cerrar')"
      >
        <div
          role="dialog"
          aria-modal="true"
          :aria-labelledby="idTitulo"
          class="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-t-xl bg-white text-stone-900 shadow-xl sm:max-h-full sm:rounded-xl"
        >
          <header class="flex items-center justify-between gap-4 border-b border-stone-200 px-6 py-4">
            <h2 :id="idTitulo" class="text-xl font-semibold"><slot name="titulo" /></h2>
            <button
              ref="botonCerrar"
              type="button"
              aria-label="Cerrar"
              class="size-10 shrink-0 cursor-pointer rounded-full text-xl hover:bg-stone-100"
              @click="emit('cerrar')"
            >
              ✕
            </button>
          </header>
          <div class="overflow-y-auto p-6"><slot /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>