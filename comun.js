/* =====================================================================
   comun.js — Temas por celebración + codificación de datos.
   Lo usan index.html (la tarjeta) y admin.html (el panel).
   ➕ Para agregar una celebración nueva: copia un bloque de TEMAS y cambia los valores.
   ===================================================================== */

/* Tipos de partícula disponibles: corazon, petalo, confeti, destello, margarita, mas, punto
   Collage: "polaroid" | "arco" | "linea" */
const TEMAS = {

  aniversario: {
    nombre: "Aniversario", desc: "Vino y oro, corazones y Polaroids", pareja: true, collage: "polaroid", sello: "♥",
    c: { crema:"#F8F0E6", crema2:"#EFE3D3", tinta:"#2B1519", tinta2:"#7A5A5F", primario:"#6B1426", oscuro:"#3A0A15", glow:"#7C1D33", acento:"#C9A25F", sobre:"#FBEFE6" },
    f: { serif:"Cormorant Garamond", display:"Cormorant Garamond", displayStyle:"italic", displayEscala:1, carta:1.3,
         google:"family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500" },
    part: { n:22, tipos:[["corazon","#8C1F36"],["corazon","#8C1F36"],["destello","#C9A25F"]] },
    t: { etqBienvenida:"— Una sorpresa para ti", boton:"Toca para descubrir tu sorpresa", etqPortada:"— Nuestro aniversario",
         subPortada:"Un pequeño rincón para recordar lo que somos.", etqContador:"— Nuestro tiempo",
         fraseContador:"Juntos creando recuerdos desde…", fraseCuenta:"Falta poco para celebrarnos…",
         etqCarta:"— Para ti", tituloCarta:"Una carta de amor", etqFinal:"— Siempre", fraseFinal:"Eres lo mejor que me ha pasado",
         pieFinal:"Feliz aniversario", firma:"Con todo mi amor" }
  },

  cumpleanos: {
    nombre: "Cumpleaños", desc: "Ciruela, coral y confeti de colores", pareja: false, collage: "polaroid", sello: "★",
    c: { crema:"#FFF6EA", crema2:"#FCE7D2", tinta:"#2E1836", tinta2:"#7C5B80", primario:"#C23B72", oscuro:"#3A1747", glow:"#7B3A8E", acento:"#F2A93B", sobre:"#FFF3E6" },
    f: { serif:"Fraunces", display:"Fraunces", displayStyle:"italic", displayEscala:.95, carta:1.18,
         google:"family=Fraunces:ital,wght@0,400;0,600;1,400;1,600" },
    part: { n:30, tipos:[["confeti","#C23B72"],["confeti","#F2A93B"],["confeti","#2FA39B"],["confeti","#7B3A8E"],["destello","#F2A93B"]] },
    t: { etqBienvenida:"— Hoy es tu día", boton:"Toca para abrir tu regalo", etqPortada:"— Feliz cumpleaños",
         subPortada:"Un día para celebrarte a ti y todo lo que eres.", etqContador:"— Tu historia",
         fraseContador:"Celebrando la vida desde que llegaste…", fraseCuenta:"Falta poco para tu día…",
         etqCarta:"— Con cariño", tituloCarta:"Unas palabras para ti", etqFinal:"— Que se cumplan tus sueños", fraseFinal:"Qué bueno que existes",
         pieFinal:"¡Feliz cumpleaños!", firma:"Con mucho cariño" }
  },

  boda: {
    nombre: "Boda", desc: "Marfil, champagne y verde salvia, marcos en arco", pareja: true, collage: "arco", sello: "&",
    c: { crema:"#FBF8F1", crema2:"#F1EADB", tinta:"#25302A", tinta2:"#6C7469", primario:"#7B6A3E", oscuro:"#26332C", glow:"#43594B", acento:"#C8B07A", sobre:"#F8F3E8" },
    f: { serif:"Playfair Display", display:"Great Vibes", displayStyle:"normal", displayEscala:1.2, carta:1.12,
         google:"family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Great+Vibes" },
    part: { n:20, tipos:[["destello","#C8B07A"],["petalo","#E6D8C8"],["petalo","#CFD9CB"]] },
    t: { etqBienvenida:"— Un día para siempre", boton:"Toca para abrir", etqPortada:"— Nuestra boda",
         subPortada:"El comienzo de nuestra historia para siempre.", etqContador:"— Nuestro camino",
         fraseContador:"Caminando juntos desde…", fraseCuenta:"Cuenta regresiva para el gran día…",
         etqCarta:"— Desde el corazón", tituloCarta:"Unas palabras para ti", etqFinal:"— Para siempre", fraseFinal:"Hoy y siempre, tú",
         pieFinal:"Felices para siempre", firma:"Con amor eterno" }
  },

  "amor-amistad": {
    nombre: "Amor y amistad", desc: "Rojo intenso y rosa, corazones", pareja: false, collage: "polaroid", sello: "♥",
    c: { crema:"#FFF1F2", crema2:"#FFE0E4", tinta:"#3A1119", tinta2:"#8A5560", primario:"#C2183A", oscuro:"#5E0F24", glow:"#A8203F", acento:"#F2A3B3", sobre:"#FFF0F1" },
    f: { serif:"Lora", display:"Lora", displayStyle:"italic", displayEscala:.95, carta:1.15,
         google:"family=Lora:ital,wght@0,400;0,500;1,400;1,500" },
    part: { n:26, tipos:[["corazon","#C2183A"],["corazon","#F08CA0"],["corazon","#F2A3B3"],["destello","#F2A3B3"]] },
    t: { etqBienvenida:"— 14 de febrero", boton:"Toca para ver qué tengo para ti", etqPortada:"— Día del amor y la amistad",
         subPortada:"Querer y ser querido es el mejor de los regalos.", etqContador:"— Lo que compartimos",
         fraseContador:"Compartiendo momentos desde…", fraseCuenta:"Falta poco para celebrarlo…",
         etqCarta:"— Desde el corazón", tituloCarta:"Para alguien especial", etqFinal:"— Gracias por estar", fraseFinal:"Contigo todo es mejor",
         pieFinal:"Feliz día del amor y la amistad", firma:"Con mucho cariño" }
  },

  madre: {
    nombre: "Día de la madre", desc: "Rosa palo, durazno y dorado suave, pétalos", pareja: false, collage: "polaroid", sello: "✿",
    c: { crema:"#FDF3EE", crema2:"#F7E3DA", tinta:"#3A2229", tinta2:"#85626B", primario:"#B5566E", oscuro:"#5B3243", glow:"#9A5970", acento:"#D9A66B", sobre:"#FFF4EF" },
    f: { serif:"Lora", display:"Lora", displayStyle:"italic", displayEscala:.95, carta:1.15,
         google:"family=Lora:ital,wght@0,400;0,500;1,400;1,500" },
    part: { n:22, tipos:[["petalo","#E9A6B5"],["petalo","#F4CBB6"],["petalo","#D98BA0"],["destello","#D9A66B"]] },
    t: { etqBienvenida:"— Para mamá", boton:"Toca para descubrir tu sorpresa", etqPortada:"— Día de la madre",
         subPortada:"Gracias por ser mi primer hogar y mi lugar seguro.", etqContador:"— Tu amor, mi historia",
         fraseContador:"Gracias por cuidarme desde el día que llegué…", fraseCuenta:"Falta poco para abrazarte…",
         etqCarta:"— Para ti, mamá", tituloCarta:"Una carta para mamá", etqFinal:"— Gracias, mamá", fraseFinal:"Tu amor es mi mayor regalo",
         pieFinal:"Feliz día de la madre", firma:"Con todo mi cariño" }
  },

  "flores-amarillas": {
    nombre: "Flores amarillas", desc: "Girasol y verde hoja, margaritas", pareja: false, collage: "linea", sello: "✿",
    c: { crema:"#FFF9DE", crema2:"#FBEFB5", tinta:"#2E2A10", tinta2:"#76703F", primario:"#9A6B00", oscuro:"#3D4A17", glow:"#6B7F26", acento:"#F2C230", sobre:"#FFF9DD" },
    f: { serif:"DM Serif Display", display:"DM Serif Display", displayStyle:"italic", displayEscala:.95, carta:1.2,
         google:"family=DM+Serif+Display:ital@0;1" },
    part: { n:20, tipos:[["margarita","#F2C230"],["margarita","#F7DD72"],["petalo","#F7DD72"],["destello","#F2C230"]] },
    t: { etqBienvenida:"— Un ramo para ti", boton:"Toca para recibir tus flores", etqPortada:"— Día de las flores amarillas",
         subPortada:"Un poco de sol para alegrar tu día.", etqContador:"— Tiempo de florecer",
         fraseContador:"Floreciendo juntos desde…", fraseCuenta:"Falta poco para el sol…",
         etqCarta:"— Con cariño", tituloCarta:"Unas palabras con sol", etqFinal:"— Eres luz", fraseFinal:"Contigo siempre sale el sol",
         pieFinal:"Felices flores amarillas", firma:"Con cariño" }
  },

  novia: {
    nombre: "Día de la novia", desc: "Perla, malva y champagne, marcos en arco", pareja: false, collage: "arco", sello: "❦",
    c: { crema:"#FCF8FB", crema2:"#F2E8F0", tinta:"#33283A", tinta2:"#80728A", primario:"#7A5C7E", oscuro:"#3E2F45", glow:"#6D5575", acento:"#CDB48A", sobre:"#FBF5FA" },
    f: { serif:"Playfair Display", display:"Great Vibes", displayStyle:"normal", displayEscala:1.2, carta:1.12,
         google:"family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Great+Vibes" },
    part: { n:22, tipos:[["petalo","#E9D3E4"],["petalo","#D9C2E6"],["destello","#CDB48A"]] },
    t: { etqBienvenida:"— Para la novia", boton:"Toca para abrir", etqPortada:"— Día de la novia",
         subPortada:"Para ti, que estás por empezar tu cuento favorito.", etqContador:"— Cuenta regresiva",
         fraseContador:"Camino a tu gran día desde…", fraseCuenta:"Falta poco para tu gran día…",
         etqCarta:"— Para ti", tituloCarta:"Unas palabras para la novia", etqFinal:"— Radiante", fraseFinal:"La novia más feliz, hoy y siempre",
         pieFinal:"Feliz día de la novia", firma:"Con cariño" }
  },

  doctor: {
    nombre: "Día del médico", desc: "Azul petróleo y menta, líneas limpias", pareja: false, collage: "linea", sello: "+",
    c: { crema:"#F2F7F8", crema2:"#E1EDEF", tinta:"#0F2A33", tinta2:"#58747C", primario:"#0F5C73", oscuro:"#0A2A3A", glow:"#14607A", acento:"#5FB6B0", sobre:"#EAF6F6" },
    f: { serif:"Libre Baskerville", display:"Libre Baskerville", displayStyle:"italic", displayEscala:.8, carta:1.05,
         google:"family=Libre+Baskerville:ital@0;1" },
    part: { n:16, tipos:[["mas","#5FB6B0"],["mas","#0F5C73"],["punto","#5FB6B0"]] },
    t: { etqBienvenida:"— Con gratitud", boton:"Toca para abrir", etqPortada:"— Día del médico",
         subPortada:"Gracias por cuidar de quienes más queremos.", etqContador:"— Vocación",
         fraseContador:"Dedicando tu vida a cuidar desde…", fraseCuenta:"Cuenta regresiva…",
         etqCarta:"— Reconocimiento", tituloCarta:"Una carta de gratitud", etqFinal:"— Gracias", fraseFinal:"Tu vocación cambia vidas",
         pieFinal:"Feliz día del médico", firma:"Con respeto y gratitud" }
  },

  mujer: {
    nombre: "Día de la mujer", desc: "Violeta, magenta y dorado, destellos", pareja: false, collage: "linea", sello: "✦",
    c: { crema:"#FAF3FB", crema2:"#F0E2F3", tinta:"#31163C", tinta2:"#7D5C88", primario:"#7B2C8F", oscuro:"#3A1450", glow:"#74309A", acento:"#D4A63A", sobre:"#FBF1FC" },
    f: { serif:"Playfair Display", display:"Playfair Display", displayStyle:"italic", displayEscala:.9, carta:1.12,
         google:"family=Playfair+Display:ital,wght@0,400;0,500;1,400" },
    part: { n:22, tipos:[["destello","#D4A63A"],["petalo","#B35CC8"],["petalo","#E3A5D8"],["corazon","#B35CC8"]] },
    t: { etqBienvenida:"— 8 de marzo", boton:"Toca para descubrir", etqPortada:"— Día de la mujer",
         subPortada:"Por tu fuerza, tu ternura y todo lo que inspiras.", etqContador:"— Tu camino",
         fraseContador:"Brillando con luz propia desde…", fraseCuenta:"Cuenta regresiva…",
         etqCarta:"— Para ti", tituloCarta:"Palabras para una mujer admirable", etqFinal:"— Admirable", fraseFinal:"Eres fuerza, eres luz",
         pieFinal:"Feliz día de la mujer", firma:"Con admiración" }
  },

  padre: {
    nombre: "Día del padre", desc: "Azul marino, cobre y crema", pareja: false, collage: "polaroid", sello: "★",
    c: { crema:"#F6F1E8", crema2:"#EAE1D0", tinta:"#1B2433", tinta2:"#667086", primario:"#1F3A5F", oscuro:"#142238", glow:"#2E5283", acento:"#B8843F", sobre:"#F3EEE4" },
    f: { serif:"Libre Baskerville", display:"Libre Baskerville", displayStyle:"italic", displayEscala:.8, carta:1.05,
         google:"family=Libre+Baskerville:ital@0;1" },
    part: { n:16, tipos:[["destello","#B8843F"],["punto","#1F3A5F"]] },
    t: { etqBienvenida:"— Para papá", boton:"Toca para descubrir tu sorpresa", etqPortada:"— Día del padre",
         subPortada:"Gracias por ser mi ejemplo y mi apoyo.", etqContador:"— Tu huella",
         fraseContador:"Gracias por guiarme desde que llegué…", fraseCuenta:"Falta poco para abrazarte…",
         etqCarta:"— Para ti, papá", tituloCarta:"Una carta para papá", etqFinal:"— Gracias, papá", fraseFinal:"Tu ejemplo me guía",
         pieFinal:"Feliz día del padre", firma:"Con todo mi cariño" }
  },

  florisol: {
    nombre: "Florisol", desc: "Verde bosque y dorado, estilo editorial", pareja: false, collage: "linea", sello: "✿",
    c: { crema:"#F3EFE6", crema2:"#E8E2D3", tinta:"#222923", tinta2:"#5A625B", primario:"#2E4734", oscuro:"#2E4734", glow:"#46593C", acento:"#C4A259", sobre:"#F5F2EB" },
    f: { serif:"Cormorant Garamond", display:"Cormorant Garamond", displayStyle:"italic", displayEscala:1, carta:1.3,
         google:"family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500" },
    part: { n:14, tipos:[["petalo","#7E9A74"],["destello","#C4A259"]] },
    t: { etqBienvenida:"— Un detalle de Florisol", boton:"Toca para abrir tu detalle", etqPortada:"— Una flor para ti",
         subPortada:"Hecho con cariño, pensado para ti.", etqContador:"— Nuestro tiempo",
         fraseContador:"Compartiendo momentos desde…", fraseCuenta:"Cuenta regresiva…",
         etqCarta:"— Para ti", tituloCarta:"Unas palabras para ti", etqFinal:"— Siempre", fraseFinal:"Gracias por ser parte de cada primavera",
         pieFinal:"Preparado por Florisol", firma:"Con cariño" }
  }
};

/* ---- Codificación: JSON → deflate → base64url (así viaja todo dentro del enlace/QR) ---- */
function _b64u(u8){ let s=""; u8.forEach(b=>s+=String.fromCharCode(b)); return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); }
async function codificarDatos(obj){
  const raw = new TextEncoder().encode(JSON.stringify(obj));
  if(window.CompressionStream){
    const z = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer());
    return "z."+_b64u(z);
  }
  return "r."+_b64u(raw);
}
async function decodificarDatos(txt){
  let t = txt.replace(/-/g,"+").replace(/_/g,"/"); const tipo = t[0]; t = t.slice(2);
  let bytes = Uint8Array.from(atob(t+"=".repeat((4-t.length%4)%4)), c=>c.charCodeAt(0));
  if(tipo==="z") bytes = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
  return JSON.parse(new TextDecoder().decode(bytes));
}
