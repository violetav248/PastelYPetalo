// @ts-nocheck
/* 
 * ARCHIVO: restaurantes.js
 * LENGUAJE: JavaScript (ES6+)
 * DESCRIPCIÓN: Sistema de Cadena de Restaurantes con Arreglos de 5 Niveles
 */

const cadenaRestaurantes = {
  nombre: "Café Pastel Y Pétalo",
  fundacion: 2002,
  sucursales: [
    {
      nombre: "Sucursal Cali",
      direccion: "CARRERA 8 - 9A CALLE 18-29",
      ciudad: "Cali",
      menus: [
        {
          nombre: "Menú Postres",
          horario: "12:00-20:00",
          platillos: [
            {
              nombre: "Cinnamon Rolls",
              precio: 7000,
              calorias: 180,
              ingredientes: [
                { nombre: "Canela En Polvo", cantidad: 1 , unidad: "Cucharada", costo: 4600 },
                { nombre: "Mantequilla", cantidad: 120, unidad: "g", costo: 10100 },
                { nombre: "Harina De Trigo", cantidad: 375, unidad: "g", costo: 500 },
                { nombre: "Azucar", cantidad: 150 , unidad: "g", costo: 4600 },
                { nombre: "Leche", cantidad: 180, unidad: "ml", costo: 4600 },
                { nombre: "Huevo", cantidad: 1 , unidad: "unidad", costo: 4600 },
              ]
            },
            {
              nombre: "Tiramisú",
              precio: 10000,
              calorias: 280,
              ingredientes: [
                { nombre: "Huevos", cantidad: 2, unidad: "unidades", costo: 2000 },
                { nombre: "Queso Mascarpone", cantidad: 250, unidad: "g", costo: 500 },
                { nombre: "Crema De Leche", cantidad: 200, unidad: "ml", costo: 300 },
                { nombre: "Azucar", cantidad: 100, unidad: "g", costo: 200 },
                { nombre: "Licor Amaretto", cantidad:1, unidad: "cucharada", costo: 200 },
                { nombre: "Espresso", cantidad: 240, unidad: "ml", costo: 200 },
                { nombre: "Cacao En Polvo", cantidad: 2, unidad: "cucharada", costo: 200 },
                { nombre: "Galletas", cantidad: 200, unidad: "g", costo: 200 },
              ]
            }
          ]
        },
        {
          nombre: "Menú Cafés",
          horario: "12:00 PM -20:00",
          platillos: [
            {
              nombre: "Moccacino",
              precio: 8000,
              calorias: 850,
              ingredientes: [
                { nombre: "Espresso", cantidad: 150, unidad: "g", costo: 2000 },
                { nombre: "Leche", cantidad: 200, unidad: "g", costo: 1500 },
                { nombre: "Cacao En Polvo", cantidad: 150, unidad: "g", costo: 5000 },
              ]
            },
          ]
        }
      ]
    },
    {
      nombre: "Sucursal Madrid",
      direccion: "Av. 6N #25-80",
      ciudad: "Cali",
      menus: [
        {
          nombre: "Menú Panaderia",
          horario: "11:00-20:00",
          platillos: [
            {
              nombre: "Palmeras De Hojaldre",
              precio: 15000,
              calorias: 120,
              ingredientes: [
                { nombre: "Masa De Hojaldre", cantidad: 250, unidad: "g", costo: 2000 },
                { nombre: "Azúcar Blanca", cantidad: 10, unidad: "g", costo: 100 },
              ]
            },
          ]
        },
      ]
    },
  ]
};
function consulta1_ingresosTotales(cadena) {
  let sumaTotal = 0;
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        sumaTotal += plat.precio;
      });
    });
  });
  return sumaTotal;
}

// CONSULTA 2: CONTEO - Total de platillos en la cadena
function consulta2_contarPlatillos(cadena) {
  let contador = 0;
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      contador += menu.platillos.length;
    });
  });
  return contador;
}

// CONSULTA 3: SUMA TOTAL - Calorías totales de todos los platillos combinados
function consulta3_caloriasTotales(cadena) {
  let sumaCalorias = 0;
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        sumaCalorias += plat.calorias;
      });
    });
  });
  return sumaCalorias;
}

// CONSULTA 4: CONTEO - Total de ingredientes únicos en toda la cadena
function consulta4_contarIngredientesUnicos(cadena) {
  const ingredientesSet = new Set();
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        plat.ingredientes.forEach(ing => {
          ingredientesSet.add(ing.nombre);
        });
      });
    });
  });
  return ingredientesSet.size;
}

// CONSULTA 5: SUMA PARCIAL - Costo total de ingredientes por sucursal
function consulta5_costoPorSucursal(cadena) {
  const resultados = {};
  cadena.sucursales.forEach(suc => {
    let sumaIngredientes = 0;
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        plat.ingredientes.forEach(ing => {
          sumaIngredientes += ing.costo;
        });
      });
    });
    resultados[suc.nombre] = sumaIngredientes;
  });
  return resultados;
}

// CONSULTA 6: SUMA PARCIAL - Precio promedio por menú
function consulta6_precioPromedioPorMenu(cadena) {
  const resultados = [];
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      let sumaPrecios = 0;
      let contador = 0;
      menu.platillos.forEach(plat => {
        sumaPrecios += plat.precio;
        contador++;
      });
      const promedio = contador > 0 ? (sumaPrecios / contador).toFixed(0) : 0;
      resultados.push({
        sucursal: suc.nombre,
        menu: menu.nombre,
        precioPromedio: promedio
      });
    });
  });
  return resultados;
}

// CONSULTA 7: PRODUCTORIA - Producto de los precios de platillos en Sucursal Centro
function consulta7_productoriaPreciosCentro(cadena) {
  let producto = 1;
  const sucCentro = cadena.sucursales.find(s => s.nombre === "Sucursal Centro");
  if (sucCentro) {
    sucCentro.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        producto *= plat.precio;
      });
    });
  }
  return producto;
}

// CONSULTA 8: CONTEO - Número de menús por sucursal
function consulta8_contarMenusPorSucursal(cadena) {
  const resultados = {};
  cadena.sucursales.forEach(suc => {
    resultados[suc.nombre] = suc.menus.length;
  });
  return resultados;
}

// CONSULTA 9: SUMA TOTAL - Costo total de todos los ingredientes en la cadena
function consulta9_costoTotalIngredientes(cadena) {
  let costoTotal = 0;
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        plat.ingredientes.forEach(ing => {
          costoTotal += ing.costo;
        });
      });
    });
  });
  return costoTotal;
}

// CONSULTA 10: SUMA PARCIAL - Total de calorías por sucursal
function consulta10_caloriasPorSucursal(cadena) {
  const resultados = {};
  cadena.sucursales.forEach(suc => {
    let sumaCalorias = 0;
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        sumaCalorias += plat.calorias;
      });
    });
    resultados[suc.nombre] = sumaCalorias;
  });
  return resultados;
}

// CONSULTA 11: CONTEO - Ingredientes por platillo (promedio)
function consulta11_promedioIngredientesPorPlatillo(cadena) {
  let totalIngredientes = 0;
  let totalPlatillos = 0;
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        totalIngredientes += plat.ingredientes.length;
        totalPlatillos++;
      });
    });
  });
  return totalPlatillos > 0 ? (totalIngredientes / totalPlatillos).toFixed(2) : 0;
}

// CONSULTA 12: SUMA PARCIAL - Ganancia total por platillo (precio - costo)
function consulta12_gananciaPorPlatillo(cadena) {
  const resultados = [];
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        const costoIngredientes = plat.ingredientes.reduce((sum, ing) => sum + ing.costo, 0);
        const ganancia = plat.precio - costoIngredientes;
        resultados.push({
          platillo: plat.nombre,
          ganancia: ganancia
        });
      });
    });
  });
  return resultados;
}

// CONSULTA 13: SUMA TOTAL - Ganancia total de la cadena
function consulta13_gananciaTotalCadena(cadena) {
  let gananciaTotal = 0;
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        const costoIngredientes = plat.ingredientes.reduce((sum, ing) => sum + ing.costo, 0);
        gananciaTotal += (plat.precio - costoIngredientes);
      });
    });
  });
  return gananciaTotal;
}

// CONSULTA 14: CONTEO - Platillos con más de 400 calorías
function consulta14_contarPlatillosAltosCalorias(cadena) {
  let contador = 0;
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        if (plat.calorias > 400) contador++;
      });
    });
  });
  return contador;
}

// CONSULTA 15: SUMA PARCIAL - Cantidad total de cada ingrediente usado
function consulta15_cantidadTotalPorIngrediente(cadena) {
  const cantidades = {};
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        plat.ingredientes.forEach(ing => {
          if (!cantidades[ing.nombre]) {
            cantidades[ing.nombre] = { cantidad: 0, unidad: ing.unidad };
          }
          cantidades[ing.nombre].cantidad += ing.cantidad;
        });
      });
    });
  });
  return cantidades;
}

// CONSULTA 16: PRODUCTORIA - Producto de calorías de platillos con menos de 300 calorías
function consulta16_productoriaCaloriasBajas(cadena) {
  let producto = 1;
  let contador = 0;
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        if (plat.calorias < 300) {
          producto *= plat.calorias;
          contador++;
        }
      });
    });
  });
  return { producto, platillosEncontrados: contador };
}

// CONSULTA 17: SUMA TOTAL - Precio máximo, mínimo y rango
function consulta17_rangoPrecios(cadena) {
  let precioMax = 0;
  let precioMin = Infinity;
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        if (plat.precio > precioMax) precioMax = plat.precio;
        if (plat.precio < precioMin) precioMin = plat.precio;
      });
    });
  });
  return {
    precioMaximo: precioMax,
    precioMinimo: precioMin,
    rango: precioMax - precioMin
  };
}

// CONSULTA 18: CONTEO - Sucursales y distribución de platillos
function consulta18_distribucionPlatillos(cadena) {
  const resultados = {
    totalSucursales: cadena.sucursales.length,
    detalles: []
  };
  cadena.sucursales.forEach(suc => {
    let totalPlatillos = 0;
    suc.menus.forEach(menu => {
      totalPlatillos += menu.platillos.length;
    });
    resultados.detalles.push({
      sucursal: suc.nombre,
      platillos: totalPlatillos
    });
  });
  return resultados;
}

// CONSULTA 19: SUMA PARCIAL - Ingresos potenciales por sucursal
function consulta19_ingresosPorSucursal(cadena) {
  const resultados = {};
  cadena.sucursales.forEach(suc => {
    let ingresosSucursal = 0;
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        ingresosSucursal += plat.precio;
      });
    });
    resultados[suc.nombre] = ingresosSucursal;
  });
  return resultados;
}

// CONSULTA 20: PRODUCTORIA y SUMA - Índice de rentabilidad (precio/costo)
function consulta20_indiceRentabilidad(cadena) {
  const resultados = [];
  cadena.sucursales.forEach(suc => {
    suc.menus.forEach(menu => {
      menu.platillos.forEach(plat => {
        const costoIngredientes = plat.ingredientes.reduce((sum, ing) => sum + ing.costo, 0);
        const indice = costoIngredientes > 0 ? (plat.precio / costoIngredientes).toFixed(2) : 0;
        resultados.push({
          platillo: plat.nombre,
          sucursal: suc.nombre,
          indiceRentabilidad: indice
        });
      });
    });
  });
  return resultados;
}

// ============================================
// EJECUCIÓN DE LAS 20 CONSULTAS
// ============================================

console.log("🍴 === CADENA DE RESTAURANTES: 20 CONSULTAS === 🍴\n");
console.log("=".repeat(70) + "\n");

console.log("📊 CONSULTA 1 - SUMA TOTAL: Ingresos totales (un platillo de cada tipo)");
console.log("Resultado: $" + consulta1_ingresosTotales(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 2 - CONTEO: Total de platillos en la cadena");
console.log("Resultado:", consulta2_contarPlatillos(cadenaRestaurantes), "platillos");
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 3 - SUMA TOTAL: Calorías totales de todos los platillos");
console.log("Resultado:", consulta3_caloriasTotales(cadenaRestaurantes), "calorías");
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 4 - CONTEO: Total de ingredientes únicos");
console.log("Resultado:", consulta4_contarIngredientesUnicos(cadenaRestaurantes), "ingredientes únicos");
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 5 - SUMA PARCIAL: Costo de ingredientes por sucursal");
console.log(consulta5_costoPorSucursal(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 6 - SUMA PARCIAL: Precio promedio por menú");
console.log(consulta6_precioPromedioPorMenu(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 7 - PRODUCTORIA: Producto de precios en Sucursal Centro");
console.log("Resultado:", consulta7_productoriaPreciosCentro(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 8 - CONTEO: Número de menús por sucursal");
console.log(consulta8_contarMenusPorSucursal(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 9 - SUMA TOTAL: Costo total de ingredientes en la cadena");
console.log("Resultado: $" + consulta9_costoTotalIngredientes(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 10 - SUMA PARCIAL: Total de calorías por sucursal");
console.log(consulta10_caloriasPorSucursal(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 11 - CONTEO: Promedio de ingredientes por platillo");
console.log("Resultado:", consulta11_promedioIngredientesPorPlatillo(cadenaRestaurantes), "ingredientes/platillo");
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 12 - SUMA PARCIAL: Ganancia por platillo");
console.log(consulta12_gananciaPorPlatillo(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 13 - SUMA TOTAL: Ganancia total de la cadena");
console.log("Resultado: $" + consulta13_gananciaTotalCadena(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 14 - CONTEO: Platillos con más de 400 calorías");
console.log("Resultado:", consulta14_contarPlatillosAltosCalorias(cadenaRestaurantes), "platillos");
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 15 - SUMA PARCIAL: Cantidad total por ingrediente");
console.log(consulta15_cantidadTotalPorIngrediente(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 16 - PRODUCTORIA: Producto de calorías (platillos < 300 cal)");
console.log(consulta16_productoriaCaloriasBajas(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 17 - SUMA TOTAL: Rango de precios");
console.log(consulta17_rangoPrecios(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 18 - CONTEO: Distribución de platillos por sucursal");
console.log(consulta18_distribucionPlatillos(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 19 - SUMA PARCIAL: Ingresos potenciales por sucursal");
console.log(consulta19_ingresosPorSucursal(cadenaRestaurantes));
console.log("\n" + "-".repeat(70) + "\n");

console.log("📊 CONSULTA 20 - PRODUCTORIA/SUMA: Índice de rentabilidad");
console.log(consulta20_indiceRentabilidad(cadenaRestaurantes));
console.log("\n" + "=".repeat(70) + "\n");

console.log("✅ ¡20 CONSULTAS COMPLETADAS EXITOSAMENTE!");