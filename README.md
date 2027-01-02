# Recetario con filtros y modal

Recetario con búsqueda, filtros, detalle en una ventana modal, raciones ajustables, favoritas y lista de la compra.

Ejercicio TW-V2 de Diseño de Interfaces Web · Tailwind y Vue.js · Dani Satorre

## Instalación y ejecución

Hace falta Node.js en versión LTS.

```bash
npm install
npm run dev
```

Después, abre http://localhost:5173.

## Estructura de componentes

```
src/
├── main.js                    Monta la aplicación
├── App.vue                    Dueño del estado: filtros, favoritas y modales
├── components/
│   ├── BuscadorRecetas.vue    Búsqueda (v-model)
│   ├── FiltrosRecetas.vue     Chips, dificultad y favoritas
│   ├── TarjetaReceta.vue      Una receta de la rejilla
│   ├── ModalBase.vue          Modal reutilizable (slots y Teleport)
│   ├── DetalleReceta.vue      Ingredientes, pasos y raciones
│   └── ListaCompra.vue        Suma de ingredientes de las favoritas
├── data/recetas.json          Las 12 recetas
└── utils/
    ├── almacen.js             Lee y guarda las favoritas
    └── cantidades.js          Formato de las cantidades
public/img/                    Ilustraciones SVG de las recetas
```

`ModalBase` no sabe qué muestra: el contenido entra por sus slots. Por eso sirve para la receta y para la lista de la compra.

## Decisiones

- **Teleport:** el modal se pinta al final de `body`, así ningún contenedor lo recorta.
- **Cierre del modal:** la X, la tecla Escape o un clic en el fondo (`@click.self`).
- **Raciones:** cantidad original / raciones originales × raciones elegidas. La cantidad `null` significa «al gusto» y no se recalcula.
- **Lista de la compra:** solo se suman ingredientes con el mismo nombre y la misma unidad, y se usan las raciones originales de cada receta.

## Uso de IA y código externo

Los datos de ejemplo, los SVG y parte de este README se han generado con IA.

La IA me ha ayudado también a programar algún componente, el componente en el que más me ha ayudado ha sido `ListaCompra`, ya que muchas de las cosas que añadia no funcionaban correctamente.

Documentación oficial de las herramientas:

- Tailwind CSS: https://tailwindcss.com/docs
- Vue.js: https://vuejs.org/guide
