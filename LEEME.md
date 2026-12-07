# Página de confirmaciones

Encuesta de fechas: cada quien escribe su nombre, marca los días que puede y todos ven qué día le funciona a más gente.

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | La página (calendario, resultados). Arriba está `CONFIG` para cambiar título y fechas. |
| `netlify/functions/votos.mjs` | Mini servidor en `/api/votos`: guarda y lee los votos en Netlify Blobs. |
| `package.json` | Le dice a Netlify que instale `@netlify/blobs`. |
| `netlify.toml` | Le dice a Netlify dónde están la página y la función. |

## 1. Personaliza

En `index.html`, busca `CONFIG`:

```js
const CONFIG = {
  titulo: "Calendario familiar",
  instruccion: "Marca los días que te funcionan",
  inicio: "2026-12-14",
  fin: "2026-12-31"
};
```

## 2. Súbela a Netlify

**Ojo:** arrastrar la carpeta a "Netlify Drop" NO sirve aquí, porque Drop no publica funciones y los votos no se guardarían. Usa una de estas dos opciones:

**Opción A: con la terminal (la más rápida)**
1. Instala Node.js si no lo tienes.
2. Dentro de esta carpeta, ejecuta:
   ```
   npm install
   npx netlify-cli login
   npx netlify-cli deploy --prod
   ```
3. Si te pregunta, elige "Create & configure a new project". El directorio a publicar es `.`.
4. Te da una URL tipo `https://algo.netlify.app`. Esa es la que compartes.

**Opción B: con GitHub**
1. Sube esta carpeta a un repositorio de GitHub.
2. En Netlify: *Add new project → Import an existing project →* elige el repo.
3. Deja todo como viene (Netlify lee `netlify.toml`) y da clic en *Deploy*.

## Cómo funciona (la lógica)

- **Una respuesta por persona.** El nombre se "normaliza" (sin acentos, minúsculas, sin espacios dobles) y eso es la llave. Así "José", "jose" y "JOSE " son la misma persona.
- **Corregir.** Si alguien escribe un nombre que ya votó, la página le muestra sus días. Al reenviar se **reemplaza** su respuesta y no se duplica.
- **Sin choques.** Cada persona se guarda en su propio registro, así que si dos votan al mismo tiempo no se pisan.
- **Resultados.** Se cuentan los votos por día: el calendario se colorea más fuerte donde hay más gente, y arriba salen los 3 mejores días con nombres.
- **Modo prueba.** Si abres `index.html` directo en tu compu (sin servidor), los votos se guardan solo en tu navegador, para que pruebes.

## Para tener en cuenta

- No hay contraseña: cualquiera con el link puede votar, y escribiendo el nombre de otra persona podría cambiar su voto. Para familia y amigos suele estar bien. Si un día lo necesitas, se puede agregar un PIN por persona.
- Para borrar todos los votos: en Netlify, *Project → Blobs → votos* y elimina las entradas.
