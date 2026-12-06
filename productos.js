/* =====================================================================
   CATÁLOGO DE PRODUCTOS — MR mecanizados Eirl
   Edita SOLO este archivo para agregar, cambiar o borrar productos.

   Cada producto es un bloque { ... } separado por coma.
   Campos:
     id           número único (no repetir)
     nombre       título que se muestra en la tarjeta
     categoria    sirve para los botones de filtro (se crean solos)
     precio       texto: "S/ 1,800"  o  "Consultar"
     descripcion  detalle técnico breve (material, acabado, lote/unidad)
     imagenes     lista de fotos dentro de la carpeta img/
                  (si hay más de una, la tarjeta permite cambiar entre ellas)
   ===================================================================== */

const PRODUCTOS = [
  {
    id: 1,
    nombre: "Protector de Cadena de Aluminio x4",
    categoria: "Piezas Mecanizadas",
    precio: "S/ 1,500",
    descripcion: "Juego de 4 protectores de cadena mecanizados en aluminio, acabado pulido. Fabricación por lote o por unidad según muestra o plano.",
    imagenes: ["img/protector-cadena-1.jpg", "img/protector-cadena-2.jpg"]
  },
  {
    id: 2,
    nombre: "Máquina Peletizadora Industrial con Gusano Elevador",
    categoria: "Maquinaria",
    precio: "S/ 69,900",
    descripcion: "Peletizadora industrial para alimento balanceado con molino y gusano elevador. Estructura de acero, motor eléctrico. Fabricación bajo pedido.",
    imagenes: ["img/peletizadora-1.jpg", "img/peletizadora-2.jpg"]
  },
  {
    id: 3,
    nombre: "Matriz y Rodillos para Peletizadora",
    categoria: "Repuestos Peletizadora",
    precio: "S/ 3,900",
    descripcion: "Matriz perforada y rodillos de acero mecanizados con precisión. Se fabrican según el diámetro y la medida de pellet que necesites.",
    imagenes: ["img/matriz-rodillos-1.jpg", "img/matriz-rodillos-2.jpg", "img/matriz-rodillos-3.jpg"]
  }

  // Para agregar otro producto, copia un bloque completo, pégalo aquí
  // (con una coma después del bloque anterior) y cambia los datos.
];
