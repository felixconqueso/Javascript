class VarLogica {
  constructor(nombre) {
    this.nombre = nombre;
  }
}

// busca el valor actual de algo (si es variable y ya tiene valor, lo devuelve)
function buscar(t, sust) {
  while (t instanceof VarLogica && sust.has(t)) {
    t = sust.get(t);
  }
  return t;
}

// intenta igualar a y b, si no se puede devuelve null
function unificar(a, b, sust) {
  a = buscar(a, sust);
  b = buscar(b, sust);

  if (a === b) return sust;

  if (a instanceof VarLogica) {
    const nueva = new Map(sust);
    nueva.set(a, b);
    return nueva;
  }
  if (b instanceof VarLogica) {
    const nueva = new Map(sust);
    nueva.set(b, a);
    return nueva;
  }
  return null;
}

const eq = (a, b) => (sust) => {
  const r = unificar(a, b, sust);
  return r ? [r] : [];
};

const and = (...metas) => (sust) => {
  let resultados = [sust];
  for (const meta of metas) {
    let nuevos = [];
    for (const s of resultados) {
      nuevos = nuevos.concat(meta(s));
    }
    resultados = nuevos;
  }
  return resultados;
};

const or = (...metas) => (sust) => metas.flatMap((meta) => meta(sust));

function consultar(meta, ...vars) {
  return meta(new Map()).map((s) => {
    const fila = vars.map((v) => buscar(v, s));
    return fila.length === 1 ? fila[0] : fila;
  });
}

//Ejercicio 1:
const heroe = new VarLogica("heroe");
const aliado = new VarLogica("aliado");
const enemigo = new VarLogica("enemigo");

// Aliados
function esAliado(x, y) {
  return or(
    and(eq(x, "Batman"), eq(y, "Robin")),
    and(eq(x, "Iron Man"), eq(y, "Spider-Man")),
    and(eq(x, "Wonder Woman"), eq(y, "Superman"))
  );
}

// Enemigos
function esEnemigo(x, y) {
  return or(
    and(eq(x, "Batman"), eq(y, "Joker")),
    and(eq(x, "Spider-Man"), eq(y, "Green Goblin")),
    and(eq(x, "Superman"), eq(y, "Lex Luthor"))
  );
}

// Mentores
function esMentor(x, y) {
  return or(
    and(eq(x, "Batman"), eq(y, "Robin")),
    and(eq(x, "Iron Man"), eq(y, "Spider-Man"))
  );
}

console.log("Aliados de Batman:", consultar(esAliado("Batman", aliado), aliado));
console.log("Enemigos de Superman:", consultar(esEnemigo("Superman", enemigo), enemigo));
console.log("Mentor de Spider-Man:", consultar(esMentor(heroe, "Spider-Man"), heroe));

console.log("Pares héroe-aliado:");
const pares = consultar(esAliado(heroe, aliado), heroe, aliado);
for (const [h, a] of pares) {
  console.log(h + " -> " + a);
}