const CLAVE = 'tw-v2-favoritas'

export function cargarFavoritas() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? []
  } catch {
    return []
  }
}

export function guardarFavoritas(ids) {
  localStorage.setItem(CLAVE, JSON.stringify(ids))
}