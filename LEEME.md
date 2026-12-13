# Termómetro sistémico del equipo · CENTTRA

App web para que un equipo responda de forma anónima desde el celular y vea el resultado conjunto. Mide la escala de posicionamiento (T17) y los cuatro principios sistémicos de Stam, y guía la conversación con el Método CRECI.

Tiene la misma arquitectura que la app del Triángulo de Polaridades: un sitio de Netlify con una función `/api` que guarda los datos en Netlify Blobs.

## Publicarla (una sola vez)

Necesitas Node.js instalado y tu cuenta de Netlify.

1. Descomprime esta carpeta y abre una terminal dentro de ella.
2. Ejecuta `npm install`.
3. Ejecuta `npx netlify-cli login`.
4. Ejecuta `npx netlify-cli deploy --prod`. Cuando pregunte, elige crear un sitio nuevo y ponle de nombre **termometro-sistemico-centtra**. Los QR de la presentación apuntan a `https://termometro-sistemico-centtra.netlify.app`.

Si ese nombre no estuviera disponible, usa otro y avísame para regenerar los QR de la presentación.

Si prefieres no usar la terminal, sube la carpeta a un repositorio de GitHub y conéctalo desde Netlify con «Add new site → Import an existing project». La configuración ya está en `netlify.toml`.

## Direcciones

| Para qué | Dirección |
|---|---|
| Inicio: entrar con un código o crear un equipo | `/` |
| Responder como integrante | `/?equipo=SALA-1` |
| Panel del facilitador | `/?equipo=SALA-1&facilitador` |
| Equipo de ejemplo con tres mediciones | `/?equipo=EJEMPLO` |

Cualquier código nuevo (por ejemplo `SALA-3`) crea un equipo abierto cuando entra la primera persona. Quien abre primero el panel del facilitador de ese equipo define su clave.

## Cómo funciona

- Cada integrante responde 15 preguntas. Mientras espera, solo ve su propia lectura.
- El facilitador abre los resultados del equipo desde su panel, con un mínimo de 3 respuestas. Si en Ajustes indica cuántas personas responden, los resultados se abren solos al completarse.
- Después de abrirlos, todos ven los resultados conjuntos en su celular, y ya no se pueden cambiar respuestas.
- Con «Nueva medición» se cierra la medición actual y empieza otra. A partir de la segunda, todos ven la evolución y los acuerdos anteriores.
- En «Acuerdo del equipo», el facilitador anota el paso elegido, la señal y la fecha, y quedan visibles para todos.

## Editar textos

Todos los textos (afirmaciones, preguntas, «por qué importa», etc.) están en `public/contenido.js`. Puedes cambiarlos y volver a publicar con `npx netlify-cli deploy --prod`. No cambies la cantidad de afirmaciones ni su letra de principio.

## Privacidad

No se guardan nombres. Los resultados del equipo nunca se muestran con menos de 3 respuestas. Igual conviene avisar que, en equipos muy chicos, las frases abiertas podrían reconocerse por el estilo de quien las escribió.
