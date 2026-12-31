const formato = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 })

export function formatearCantidad(cantidad, unidad) {
  if (cantidad === null) return 'al gusto'
  return `${formato.format(cantidad)} ${unidad}`.trim()
}