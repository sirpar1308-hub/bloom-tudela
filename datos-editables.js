/* =====================================================================
   DATOS EDITABLES DE LA WEB DE BLOOM
   Aquí está todo lo que cambia a menudo. No hace falta tocar nada más.
   Reglas: cada texto va entre comillas "..." y cada línea termina en coma.
   Los precios llevan punto, no coma: 12.50 (la web lo enseña como 12,50 €).
   ===================================================================== */


/* ---------- 1. NOVEDADES Y TEMPORADA ----------
   Cada bloque { ... } es una tarjeta, en el orden en que salen.
   · Para AÑADIR una: copia un bloque entero (de { a },) y cambia los datos.
   · Para QUITAR una: borra su bloque entero (de { a },).
   · La foto va en la carpeta img/ (cuadrada, unos 640x640, en .webp o .jpg).
     Usa siempre un NOMBRE NUEVO para cada foto nueva (p. ej. nov-tostada-enero.webp):
     si reutilizas un nombre, algunos móviles seguirán viendo la foto vieja unos días.
   · "etiqueta" es el texto pequeño de arriba de la tarjeta.
*/
const NOVEDADES = [
  {
    etiqueta: "Nuevo sándwich",
    nombre: "Kata-Sando",
    descripcion: "Cabezada ibérica, ensalada de col, pepino encurtido y salsa tonkatsu.",
    precio: 12.50,
    foto: "img/nov-kata-sando-v2.webp",
  },
  {
    etiqueta: "Bebida de invierno",
    nombre: "Chocolate caliente",
    descripcion: "Chocolate caliente o chocolate blanco cremoso.",
    precio: 3.50,
    foto: "img/nov-chocolate-v2.webp",
  },
  {
    etiqueta: "Bebida de invierno",
    nombre: "Ice matcha coco",
    descripcion: "Matcha ceremonial, leche de coco, sirope de coco y hielo.",
    precio: 5.50,
    foto: "img/nov-matcha-coco-v2.webp",
  },
  {
    etiqueta: "Bebida de invierno",
    nombre: "Tiramisú latte",
    descripcion: "Café, crema de tiramisú y cacao.",
    precio: 4.50,
    foto: "img/nov-tiramisu.webp",
  },
];

/* Nieve cayendo en el bloque de novedades: true en invierno, false el resto del año. */
const NIEVE = true;


/* ---------- 2. MENÚ DEL DÍA (sábados y domingos) ----------
   Los platos cambian cada mes. Cambia el mes y los platos.
   Cada plato: ["Nombre", "detalle en pequeño"]. Si no tiene detalle, deja "".
*/
const MENU = {
  mes: "diciembre",
  primeros: [
    ["Ensalada templada de setas", "con yema de huevo curada en soja"],
    ["Penca de acelga", "rellena de bacon y queso"],
    ["Ñoquis con gorgonzola y nueces", ""],
    ["Carpaccio de ternera", ""],
  ],
  segundos: [
    ["Secreto ibérico", "con crema de boniato"],
    ["Lenguado con beurre blanc", ""],
    ["Canelón de carrillera ibérica", ""],
    ["Confit de pato con parmentier", "y salsa de frutos rojos (+4 €)"],
  ],
};
