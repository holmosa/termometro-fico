// Lógica del Termómetro Sistémico del Equipo (independiente del almacenamiento).
// store: { get(key) -> obj|null, set(key,obj), list(prefix) -> [keys], del(key) }
import { createHash, randomBytes } from "node:crypto";

export const MAPA = ["P","P","P","P","O","O","O","O","I","I","I","I","R","R","R","R"];
const PR = ["P","O","I","R"];
const MIN_REVELAR = 3;

const hash = s => createHash("sha256").update("termometro:" + s).digest("hex");
const limpiaEq = s => String(s || "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 40);
const ahora = () => new Date().toISOString();
const err = (msg, code = 400) => { const e = new Error(msg); e.code = code; throw e; };
const kMeta = eq => `m/${eq}`;
const kResp = (eq, r, id) => `r/${eq}/${r}/${id}`;
const kResumen = (eq, r) => `s/${eq}/${r}`;

function validaResp(x) {
  if (!x || typeof x !== "object") err("Respuesta vacía.");
  const n = v => Number.isInteger(v) && v >= 0 && v <= 10;
  if (!n(x.escala)) err("Falta la escala.");
  if (!Array.isArray(x.items) || x.items.length !== MAPA.length || !x.items.every(n)) err("Faltan afirmaciones por responder.");
  if (!PR.includes(x.recurso)) err("Falta elegir una fortaleza.");
  const paso = String(x.paso || "").slice(0, 400).trim();
  return { escala: x.escala, items: x.items, recurso: x.recurso, paso };
}

const prom = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : null;
const r1 = v => v == null ? null : Math.round(v * 10) / 10;

// Resumen anónimo de una medición
export function resumir(resps) {
  const n = resps.length;
  const porPr = {};
  for (const p of PR) {
    const vals = resps.map(r => prom(r.items.filter((_, i) => MAPA[i] === p)));
    porPr[p] = { prom: r1(prom(vals)), min: r1(Math.min(...vals)), max: r1(Math.max(...vals)) };
  }
  const items = MAPA.map((_, i) => {
    const vals = resps.map(r => r.items[i]);
    return { prom: r1(prom(vals)), rango: Math.max(...vals) - Math.min(...vals), vals: vals.slice().sort((a, b) => a - b) };
  });
  const recursos = Object.fromEntries(PR.map(p => [p, resps.filter(r => r.recurso === p).length]));
  const pasos = resps.map(r => r.paso).filter(Boolean).sort();
  const escalaVals = resps.map(r => r.escala).sort((a, b) => a - b);
  return { n, escala: { prom: r1(prom(escalaVals)), vals: escalaVals }, principios: porPr, items, recursos, pasos };
}

async function respuestas(store, eq, ronda) {
  const keys = await store.list(`r/${eq}/${ronda}/`);
  const out = [];
  for (const k of keys) { const v = await store.get(k); if (v) out.push(v); }
  return out;
}

function publicMeta(m) {
  const { claveHash, ...resto } = m;
  return { ...resto, tieneClave: !!claveHash };
}

async function nuevaMeta(store, eq, datos = {}) {
  const m = {
    equipo: eq, nombre: String(datos.nombre || "").slice(0, 60).trim(),
    claveHash: datos.clave ? hash(datos.clave) : null,
    esperadas: Number.isInteger(datos.esperadas) && datos.esperadas >= MIN_REVELAR ? datos.esperadas : null,
    ronda: 1, revelado: false, rondas: [{ n: 1, inicio: ahora(), acuerdo: null }], creado: ahora()
  };
  await store.set(kMeta(eq), m);
  return m;
}

async function estado(store, eq, { id, clave } = {}) {
  if (eq === "EJEMPLO") return ejemplo(id);
  let m = await store.get(kMeta(eq));
  if (!m) m = await nuevaMeta(store, eq); // equipos de sala: se crean al primer ingreso
  const esFac = !!(clave && m.claveHash && hash(clave) === m.claveHash);
  const actuales = await respuestas(store, eq, m.ronda);
  const mia = id ? actuales.find(r => r.id === id) || null : null;
  const historial = [];
  for (const r of m.rondas.filter(x => x.n < m.ronda)) {
    const s = await store.get(kResumen(eq, r.n));
    if (s) historial.push({ n: r.n, inicio: r.inicio, acuerdo: r.acuerdo, resumen: s });
  }
  const ver = m.revelado || esFac;
  return {
    meta: publicMeta(m), esFac, n: actuales.length, minimo: MIN_REVELAR,
    mia: mia ? { escala: mia.escala, items: mia.items, recurso: mia.recurso, paso: mia.paso } : null,
    resumen: ver && actuales.length >= MIN_REVELAR ? resumir(actuales) : null,
    historial
  };
}

export async function handle(body, store) {
  const accion = body.accion;
  if (accion === "crear") {
    let eq = limpiaEq(body.equipo);
    if (!body.clave || String(body.clave).length < 4) err("La clave debe tener al menos 4 caracteres.");
    if (eq) {
      const ex = await store.get(kMeta(eq));
      if (ex && (ex.claveHash || (await store.list(`r/${eq}/`)).length)) err("Ese código ya está en uso. Elige otro.");
    } else {
      do { eq = "EQ-" + randomBytes(3).toString("hex").toUpperCase(); } while (await store.get(kMeta(eq)));
    }
    const m = await nuevaMeta(store, eq, body);
    return { ok: true, equipo: eq, meta: publicMeta(m) };
  }

  const eq = limpiaEq(body.equipo);
  if (!eq) err("Falta el código del equipo.");

  if (accion === "estado") return estado(store, eq, body);

  if (eq === "EJEMPLO") err("El equipo de ejemplo es solo de lectura.");

  if (accion === "responder") {
    const id = String(body.id || "").replace(/[^a-z0-9]/gi, "").slice(0, 32);
    if (id.length < 8) err("Identificador inválido.");
    let m = await store.get(kMeta(eq)) || await nuevaMeta(store, eq);
    if (m.revelado) err("Los resultados de esta medición ya se abrieron; ya no se pueden cambiar respuestas.", 409);
    const r = validaResp(body.respuesta);
    await store.set(kResp(eq, m.ronda, id), { id, ...r, ts: ahora() });
    if (m.esperadas) {
      const n = (await store.list(`r/${eq}/${m.ronda}/`)).length;
      if (n >= m.esperadas) { m = await store.get(kMeta(eq)); m.revelado = true; await store.set(kMeta(eq), m); }
    }
    return estado(store, eq, { id });
  }

  if (accion === "facilitador") {
    const m = await store.get(kMeta(eq)) || await nuevaMeta(store, eq);
    const clave = String(body.clave || "");
    if (!m.claveHash) {
      // Equipo abierto (sala): quien entra primero como facilitador define la clave.
      if (clave.length < 4) err("Define una clave de al menos 4 caracteres.");
      m.claveHash = hash(clave);
      if (body.nombre) m.nombre = String(body.nombre).slice(0, 60).trim();
      await store.set(kMeta(eq), m);
    } else if (hash(clave) !== m.claveHash) err("Clave incorrecta.", 403);

    const op = body.op;
    if (op === "revelar") {
      const n = (await store.list(`r/${eq}/${m.ronda}/`)).length;
      if (n < MIN_REVELAR) err(`Se necesitan al menos ${MIN_REVELAR} respuestas para abrir los resultados del equipo.`);
      m.revelado = true;
    } else if (op === "ocultar") {
      m.revelado = false;
    } else if (op === "nueva") {
      const act = await respuestas(store, eq, m.ronda);
      if (act.length < MIN_REVELAR) err(`La medición actual necesita al menos ${MIN_REVELAR} respuestas antes de abrir una nueva.`);
      await store.set(kResumen(eq, m.ronda), resumir(act));
      m.ronda += 1; m.revelado = false;
      m.rondas.push({ n: m.ronda, inicio: ahora(), acuerdo: null });
    } else if (op === "acuerdo") {
      const a = body.acuerdo || {};
      const t = v => String(v || "").slice(0, 300).trim();
      m.rondas[m.rondas.length - 1].acuerdo = { paso: t(a.paso), senal: t(a.senal), fecha: t(a.fecha) };
    } else if (op === "config") {
      if (body.nombre !== undefined) m.nombre = String(body.nombre).slice(0, 60).trim();
      const e = Number(body.esperadas);
      m.esperadas = Number.isInteger(e) && e >= MIN_REVELAR ? e : null;
    } else if (op === "reiniciar") {
      for (const k of await store.list(`r/${eq}/${m.ronda}/`)) await store.del(k);
      m.revelado = false;
    } else if (op && op !== "entrar") err("Operación desconocida.");
    await store.set(kMeta(eq), m);
    return estado(store, eq, { clave });
  }

  err("Acción desconocida.");
}

// ---------- Equipo de ejemplo (solo lectura, tres mediciones) ----------
function ejemplo(id) {
  // 7 personas; cada fila: escala, 16 afirmaciones (orden de MAPA), recurso, paso
  const R1 = [
    [5, [3,6,4,3,8,7,6,7,5,4,3,6,4,6,3,4], "R", "Que las decisiones de prioridades no cambien después de cada reunión."],
    [4, [2,7,3,2,9,8,7,8,6,5,4,7,3,7,4,3], "I", "Saber quién decide cuando el gerente no está."],
    [6, [1,4,2,1,6,5,3,5,4,3,2,4,2,5,2,2], "R", ""],
    [3, [4,8,5,4,9,9,8,8,7,6,6,8,5,8,5,5], "P", "Que se reconozca lo que hacíamos antes de la reestructuración."],
    [6, [2,5,3,2,5,4,4,5,3,3,2,5,3,5,3,3], "R", "Menos reuniones de pasillo y más acuerdos en la reunión del lunes."],
    [5, [3,7,4,3,8,6,9,7,5,5,3,6,4,6,3,4], "I", ""],
    [7, [1,3,2,1,4,3,2,4,2,2,1,3,2,4,2,2], "R", "Que el nuevo coordinador tenga claro qué decide él y qué el equipo."]
  ];
  const R2 = [
    [6, [3,5,4,3,6,5,5,5,5,4,3,6,3,5,3,3], "R", "Que el acuerdo de decisiones se sostenga también en las semanas de cierre."],
    [6, [2,6,3,2,6,6,5,6,6,5,4,6,3,6,4,3], "O", ""],
    [7, [1,4,2,1,4,3,3,4,4,3,2,4,2,4,2,2], "R", "Dedicar diez minutos del lunes a lo que aprendimos."],
    [5, [3,7,4,3,7,6,6,6,7,6,5,7,4,7,4,4], "P", "Nombrar a quienes se fueron en la reestructuración, sin culpas."],
    [7, [2,4,2,2,4,3,3,4,3,3,2,4,2,4,2,2], "O", ""],
    [6, [3,6,3,3,5,5,6,5,6,5,4,6,3,5,3,3], "I", "Que se vea el esfuerzo de quienes cubren los turnos de fin de mes."],
    [7, [1,3,2,1,3,3,2,3,3,2,2,3,2,3,2,2], "R", ""]
  ];
  const R3 = [
    [7, [2,4,3,2,4,4,3,3,5,4,3,6,3,4,2,2], "O", "Seguir revisando el acuerdo cada mes."],
    [7, [2,5,2,2,4,4,4,4,6,6,4,6,2,5,3,2], "O", "Que el reconocimiento no dependa solo del gerente."],
    [8, [1,3,2,1,3,2,2,2,4,3,2,4,2,3,2,2], "R", ""],
    [6, [3,5,3,3,5,5,4,4,7,7,5,7,3,5,3,3], "P", "Que quienes cubren los cierres puedan pedir ayuda sin sentir que fallan."],
    [8, [1,3,2,1,3,2,2,2,3,3,2,4,2,3,1,1], "O", ""],
    [7, [2,4,3,2,4,3,4,3,7,6,4,6,3,4,2,2], "I", "Un reconocimiento explícito al cierre de cada mes."],
    [8, [1,2,1,1,2,2,2,2,4,3,2,5,1,3,2,1], "R", ""]
  ];
  const conv = rs => rs.map(([escala, items, recurso, paso], i) => ({ id: "e" + i, escala, items, recurso, paso }));
  const meta = {
    equipo: "EJEMPLO", nombre: "Equipo de operaciones (ejemplo)", esperadas: null, ronda: 3, revelado: true, tieneClave: false,
    rondas: [
      { n: 1, inicio: "2026-08-03T12:00:00Z", acuerdo: { paso: "Las decisiones de prioridades se toman en la reunión del lunes y quedan escritas.", senal: "Nadie vuelve a discutir una prioridad acordada sin traerla al lunes.", fecha: "Volvemos a medir en 6 semanas" } },
      { n: 2, inicio: "2026-09-14T12:00:00Z", acuerdo: { paso: "Cerrar cada mes nombrando qué sostuvo cada uno, también quienes cubren los cierres.", senal: "Al menos un reconocimiento concreto por persona en el cierre de mes.", fecha: "Volvemos a medir en 6 semanas" } },
      { n: 3, inicio: "2026-10-26T12:00:00Z", acuerdo: null }
    ], creado: "2026-08-03T12:00:00Z"
  };
  return {
    meta, esFac: false, n: R3.length, minimo: MIN_REVELAR, mia: null, ejemplo: true,
    resumen: resumir(conv(R3)),
    historial: [
      { n: 1, inicio: meta.rondas[0].inicio, acuerdo: meta.rondas[0].acuerdo, resumen: resumir(conv(R1)) },
      { n: 2, inicio: meta.rondas[1].inicio, acuerdo: meta.rondas[1].acuerdo, resumen: resumir(conv(R2)) }
    ]
  };
}
